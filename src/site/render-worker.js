// Worker-thread entry point; the rendering logic lives in render-pool.js.
import { parentPort, workerData } from 'node:worker_threads';
import { createChunkRenderer } from './render-pool.js';

const renderChunk = createChunkRenderer(workerData);

parentPort.on('message', ({ start, bodies }) => {
  parentPort.postMessage({ start, results: renderChunk(bodies) });
});
