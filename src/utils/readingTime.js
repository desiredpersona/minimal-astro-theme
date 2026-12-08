import { READING_TIME_FORMAT } from '../consts';

const WORDS_PER_MINUTE = 200;

// Takes a post's raw markdown body and returns e.g. "3 min read",
// worded by READING_TIME_FORMAT in src/consts.js.
export function readingTime(body) {
  const words = body.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return READING_TIME_FORMAT.replaceAll('{minutes}', String(minutes));
}
