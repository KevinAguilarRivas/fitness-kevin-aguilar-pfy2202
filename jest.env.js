const JSDOMEnvironment = require('jest-environment-jsdom');

// El jsdom de Jest 27 no incluye las APIs de red que necesita MSW 2,
// Por eso se agregan las que ya trae Node.js
const APIS_DE_NODE = [
  'fetch', 'Request', 'Response', 'Headers', 'FormData', 'Blob',
  'AbortController', 'AbortSignal', 'TextEncoder', 'TextDecoder',
  'ReadableStream', 'WritableStream', 'TransformStream', 'BroadcastChannel',
];

module.exports = class JSDOMConRed extends JSDOMEnvironment {
  async setup() {
    await super.setup();
    APIS_DE_NODE.forEach((api) => {
      this.global[api] = global[api];
    });
  }
};
