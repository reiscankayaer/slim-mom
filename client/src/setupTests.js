import { TextDecoder, TextEncoder } from 'util';

// react-router needs these, and the jsdom version in react-scripts does not provide them.
Object.assign(global, { TextDecoder, TextEncoder });
