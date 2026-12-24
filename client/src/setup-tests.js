import '@testing-library/jest-dom/vitest';

// Node.js 25 and newer has its own empty localStorage, which hides the one from jsdom.
if (!globalThis.localStorage) {
  Object.defineProperty(globalThis, 'localStorage', {
    value: globalThis.jsdom.window.localStorage,
    configurable: true,
  });
}
