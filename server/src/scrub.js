import { geezToArabic } from './normalize.js';

/**
 * Removes identifying details from user text before it is sent to an AI provider.
 * Free-tier prompts may be read by the provider, so phone numbers, email addresses
 * and long digit runs (IDs, bank accounts) never leave our server.
 * Names and places cannot be removed reliably; the app asks users not to include them.
 */

const EMAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu;
// 6+ digits, allowing up to two separators (space, dot, dash, slash, brackets) between digits; optional leading + or (.
const LONG_NUMBER = /\+?\(?\d(?:[\s.\-/()]{0,2}\d){5,}\)?/g;

export function scrub(text) {
  return geezToArabic(text).replace(EMAIL, '[email]').replace(LONG_NUMBER, '[number]');
}
