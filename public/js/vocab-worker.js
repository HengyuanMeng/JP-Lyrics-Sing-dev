import { collectWords } from './vocab-data.js';

self.onmessage = async ({data}) => {
  try { self.postMessage(await collectWords(data)); }
  catch (error) { self.postMessage({error: error.message}); }
};
