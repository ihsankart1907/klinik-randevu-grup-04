'use strict';
// H6 yardımcıları: save çağrısı, setItem girişimi ve başarılı yazma ayrı sayılır.
const {fixture, memoryStorage, context, demo} = require('./helpers.cjs');

function counted(options = {}) {
  const storage = options.storage || memoryStorage();
  let attempts = 0;
  const write = storage.setItem.bind(storage);
  storage.setItem = (key, value) => { attempts++; write(key, value); };
  const f = fixture({...options, storage});
  let saves = 0;
  for (const name of ['update', 'add']) {
    const original = f.repository[name];
    f.repository[name] = (...args) => { saves++; return original(...args); };
  }
  // Kurulumdaki yazmalar fark hesabına girmez; counts() her çağrıda yeni kopya döndürür.
  const counts = () => ({saves, attempts, writes: storage.writes});
  return {...f, counts};
}

module.exports = {counted, memoryStorage, context, demo};
