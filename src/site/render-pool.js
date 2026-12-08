import os from 'node:os';
import { Worker } from 'node:worker_threads';
import { createLinkResolver, renderBody, ROOT_TOKEN } from '../render.js';

const WORKER_URL = new URL('./render-worker.js', import.meta.url);
const CHUNK_SIZE = 64;
const MAX_THREADS = 8;

/** Default number of render threads: all available cores, capped. */
export function defaultThreads() {
  return Math.max(1, Math.min(os.availableParallelism(), MAX_THREADS));
}

/**
 * Creates a function that renders a batch of bodies. Used on the main thread
 * and inside render workers, so both paths produce identical output.
 *
 * @param {object} options
 * @param {string} options.frontend Steem front-end base URL.
 * @param {string[]} options.accounts archived accounts (for local links).
 * @param {Array<[string, string]>} options.slugs `author/permlink` → slug entries.
 * @param {number} options.textLimit plain-text length limit.
 * @param {string} [options.rootToken] placeholder expected by the caller; each
 *   thread has its own random `ROOT_TOKEN`, so worker output is rewritten to it.
 * @returns {(bodies: string[]) => Array<{html: string, text: string, images: string[]}>}
 */
export function createChunkRenderer({
  frontend,
  accounts,
  slugs,
  textLimit,
  rootToken = ROOT_TOKEN,
}) {
  const resolveLocal = createLinkResolver({
    frontend,
    accounts: new Set(accounts),
    items: new Map(slugs),
  });
  return (bodies) =>
    bodies.map((body) => {
      const result = renderBody(body, { frontend, resolveLocal, textLimit });
      if (rootToken !== ROOT_TOKEN)
        result.html = result.html.replaceAll(ROOT_TOKEN, rootToken);
      return result;
    });
}

/**
 * Renders many bodies, in parallel worker threads when that pays off.
 * Results are identical to calling `renderBody` sequentially.
 *
 * @param {string[]} bodies
 * @param {object} options
 * @param {string} options.frontend Steem front-end base URL.
 * @param {string[]} options.accounts archived accounts (for local links).
 * @param {Array<[string, string]>} options.slugs `author/permlink` → slug entries.
 * @param {number} options.textLimit plain-text length limit.
 * @param {number} [options.threads] worker count; 1 renders on the main thread.
 * @returns {Promise<Array<{html: string, text: string, images: string[]}>>}
 */
export async function renderBodies(
  bodies,
  { frontend, accounts, slugs, textLimit, threads = defaultThreads() }
) {
  if (threads <= 1 || bodies.length < CHUNK_SIZE * 2) {
    return createChunkRenderer({ frontend, accounts, slugs, textLimit })(
      bodies
    );
  }

  const results = new Array(bodies.length);
  let next = 0;
  const workers = [];
  const workerData = {
    frontend,
    accounts,
    slugs,
    textLimit,
    rootToken: ROOT_TOKEN,
  };
  const run = () =>
    new Promise((resolve, reject) => {
      const worker = new Worker(WORKER_URL, { workerData });
      workers.push(worker);
      const dispatch = () => {
        if (next >= bodies.length) return resolve();
        const start = next;
        next = Math.min(bodies.length, start + CHUNK_SIZE);
        worker.postMessage({ start, bodies: bodies.slice(start, next) });
      };
      worker.on('message', ({ start, results: chunk }) => {
        for (let i = 0; i < chunk.length; i++) results[start + i] = chunk[i];
        dispatch();
      });
      worker.once('error', reject);
      worker.once('exit', (code) =>
        reject(new Error(`Render worker exited unexpectedly (code ${code})`))
      );
      dispatch();
    });

  try {
    await Promise.all(
      Array.from(
        { length: Math.min(threads, Math.ceil(bodies.length / CHUNK_SIZE)) },
        run
      )
    );
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
  return results;
}
