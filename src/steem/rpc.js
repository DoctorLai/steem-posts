import { silentLogger } from '../log.js';

const USER_AGENT =
  'steem-posts-sync (+https://github.com/doctorlai/steem-posts)';

export class RpcError extends Error {
  /**
   * @param {string} message
   * @param {{node?: string, code?: number, data?: unknown, status?: number, cause?: unknown}} [details]
   */
  constructor(message, { node, code, data, status, cause } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = 'RpcError';
    this.node = node;
    this.code = code;
    this.data = data;
    this.status = status;
  }
}

const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Creates a JSON-RPC 2.0 client for Steem API nodes with failover.
 *
 * A request is tried on every node in turn (sticking to the last healthy node),
 * plus `retries` extra attempts, waiting with exponential backoff between
 * attempts. Network errors, timeouts, non-2xx responses, malformed JSON and
 * JSON-RPC errors all trigger failover, because public nodes differ in
 * reliability and API support.
 *
 * @param {object} options
 * @param {string[]} options.nodes RPC endpoints, e.g. `https://api.steemit.com`.
 * @param {number} [options.timeoutMs] per-request timeout.
 * @param {number} [options.retries] extra attempts after every node was tried once.
 * @param {number} [options.backoffMs] base delay between attempts.
 * @param {number} [options.maxBackoffMs] cap for the backoff delay.
 * @param {typeof fetch} [options.fetchImpl] injectable fetch (tests).
 * @param {(ms: number) => Promise<void>} [options.sleep] injectable sleep (tests).
 * @param {ReturnType<import('../log.js').createLogger>} [options.logger]
 * @returns {{call: (method: string, params?: unknown) => Promise<any>, readonly node: string}}
 */
export function createRpcClient({
  nodes,
  timeoutMs = 30000,
  retries = 3,
  backoffMs = 1000,
  maxBackoffMs = 15000,
  fetchImpl = globalThis.fetch,
  sleep = defaultSleep,
  logger = silentLogger,
}) {
  if (!Array.isArray(nodes) || nodes.length === 0) {
    throw new Error('createRpcClient: at least one RPC node is required');
  }
  const maxAttempts = nodes.length + Math.max(0, retries);
  let current = 0;
  let nextId = 1;

  async function callOnce(node, method, params) {
    const id = nextId++;
    let text;
    let response;
    try {
      response = await fetchImpl(node, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json',
          'user-agent': USER_AGENT,
        },
        body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
        signal: AbortSignal.timeout(timeoutMs),
      });
      text = await response.text();
    } catch (error) {
      const reason =
        error?.name === 'TimeoutError'
          ? `timed out after ${timeoutMs}ms`
          : error?.message || String(error);
      throw new RpcError(`${method} on ${node}: ${reason}`, {
        node,
        cause: error,
      });
    }
    if (!response.ok) {
      throw new RpcError(`${method} on ${node}: HTTP ${response.status}`, {
        node,
        status: response.status,
      });
    }
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      throw new RpcError(`${method} on ${node}: response is not valid JSON`, {
        node,
      });
    }
    if (json?.error) {
      const detail = json.error.message || JSON.stringify(json.error);
      throw new RpcError(`${method} on ${node}: ${detail}`, {
        node,
        code: json.error.code,
        data: json.error.data,
      });
    }
    if (!json || typeof json !== 'object' || !('result' in json)) {
      throw new RpcError(`${method} on ${node}: response has no "result"`, {
        node,
      });
    }
    return json.result;
  }

  async function call(method, params = []) {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const node = nodes[current];
      try {
        return await callOnce(node, method, params);
      } catch (error) {
        lastError = error;
        current = (current + 1) % nodes.length;
        if (attempt === maxAttempts) break;
        const delay = Math.min(
          maxBackoffMs,
          backoffMs * 2 ** Math.floor((attempt - 1) / nodes.length)
        );
        logger.warn(
          `${error.message} (attempt ${attempt}/${maxAttempts}, next: ${nodes[current]} in ${delay}ms)`
        );
        await sleep(delay);
      }
    }
    throw new RpcError(
      `${method} failed after ${maxAttempts} attempt(s); last error: ${lastError.message}`,
      {
        node: lastError.node,
        code: lastError.code,
        data: lastError.data,
        status: lastError.status,
        cause: lastError,
      }
    );
  }

  return {
    call,
    get node() {
      return nodes[current];
    },
  };
}
