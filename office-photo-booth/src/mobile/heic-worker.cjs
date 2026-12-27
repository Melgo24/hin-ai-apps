// Run the WASM decoder off the HTTP server thread.
const { parentPort, workerData } = require('node:worker_threads');
const convert = require('heic-convert');
convert({buffer:Buffer.from(workerData),format:'JPEG',quality:0.95})
  .then(bytes => parentPort.postMessage(new Uint8Array(bytes)))
  .catch(() => { throw new Error('HEIC 解碼失敗'); });
