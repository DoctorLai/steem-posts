import { parentPort, workerData } from 'node:worker_threads';
import { createLinkResolver, renderBody, ROOT_TOKEN } from '../render.js';

const { frontend, accounts, slugs, textLimit, rootToken } = workerData;
const resolveLocal = createLinkResolver({ frontend, accounts: new Set(accounts), items: new Map(slugs) });

parentPort.on('message', ({ start, bodies }) => {
  const results = bodies.map((body) => {
    const result = renderBody(body, { frontend, resolveLocal, textLimit });
    // Each thread has its own random placeholder; use the main thread's.
    result.html = result.html.replaceAll(ROOT_TOKEN, rootToken);
    return result;
  });
  parentPort.postMessage({ start, results });
});
