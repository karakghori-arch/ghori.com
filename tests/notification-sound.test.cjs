const assert = require('node:assert/strict');
const test = require('node:test');
const { MAX_FILE_BYTES, validateFile } = require('../staff/notification-sound.js');

test('accepts a non-empty local MP3 file up to the configured size limit', () => {
  assert.equal(validateFile({ name: 'order-alert.MP3', size: MAX_FILE_BYTES }), true);
});

test('rejects non-MP3 and empty files', () => {
  assert.throws(() => validateFile({ name: 'alert.wav', size: 2048 }), /Choose an MP3/);
  assert.throws(() => validateFile({ name: 'empty.mp3', size: 0 }), /empty or invalid/);
});

test('rejects MP3 files larger than the configured size limit', () => {
  assert.throws(() => validateFile({ name: 'large.mp3', size: MAX_FILE_BYTES + 1 }), /smaller than 10 MB/);
});
