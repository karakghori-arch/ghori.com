(() => {
  const databaseName = 'karak-ghori-staff-notifications';
  const storeName = 'preferences';
  const soundKey = 'new-order-sound';
  const MAX_FILE_BYTES = 10 * 1024 * 1024;
  let audio = null;
  let audioUrl = null;

  function validateFile(file) {
    if (!file || typeof file.name !== 'string' || !/\.mp3$/i.test(file.name)) {
      throw new Error('Choose an MP3 file.');
    }
    if (!Number.isFinite(file.size) || file.size <= 0) {
      throw new Error('The selected MP3 file is empty or invalid.');
    }
    if (file.size > MAX_FILE_BYTES) {
      throw new Error('Choose an MP3 file smaller than 10 MB.');
    }
    return true;
  }

  function openDatabase() {
    if (!globalThis.indexedDB) {
      return Promise.reject(new Error('This browser does not support saving a local notification sound.'));
    }

    return new Promise((resolve, reject) => {
      const request = globalThis.indexedDB.open(databaseName, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(storeName)) {
          request.result.createObjectStore(storeName);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open notification sound storage.'));
    });
  }

  function withStore(mode, operation) {
    return openDatabase().then((database) => new Promise((resolve, reject) => {
      let transaction;
      let request;
      let settled = false;
      const finish = (error, value) => {
        if (settled) return;
        settled = true;
        database.close();
        if (error) reject(error);
        else resolve(value);
      };

      try {
        transaction = database.transaction(storeName, mode);
        request = operation(transaction.objectStore(storeName));
      } catch (error) {
        finish(error);
        return;
      }

      transaction.oncomplete = () => finish(null, request?.result ?? null);
      transaction.onerror = () => finish(transaction.error || new Error('Notification sound storage failed.'));
      transaction.onabort = () => finish(transaction.error || new Error('Notification sound storage was cancelled.'));
    }));
  }

  function useAudio(blob) {
    const nextUrl = URL.createObjectURL(blob);
    const nextAudio = new Audio(nextUrl);
    nextAudio.preload = 'auto';
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = nextUrl;
    audio = nextAudio;
  }

  async function load() {
    const record = await withStore('readonly', (store) => store.get(soundKey));
    if (!record?.blob || typeof record.name !== 'string') return '';
    useAudio(record.blob);
    return record.name;
  }

  async function save(file) {
    validateFile(file);
    await withStore('readwrite', (store) => store.put({ name: file.name, blob: file }, soundKey));
    useAudio(file);
    return file.name;
  }

  async function clear() {
    await withStore('readwrite', (store) => store.delete(soundKey));
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = null;
    audio = null;
  }

  async function play() {
    if (!audio) throw new Error('Select and save an MP3 notification sound first.');
    audio.currentTime = 0;
    await audio.play();
  }

  const api = Object.freeze({ MAX_FILE_BYTES, validateFile, load, save, clear, play });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.KarakGhoriNotificationSound = api;
})();
