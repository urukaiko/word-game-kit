/**
 * Application configuration.
 * Change APP_NAME to rebrand the game across all UI surfaces.
 */
export const APP_NAME = 'WordGame';

/**
 * Directory where dictionary JSON files are stored.
 * Falls back to './data' if the DATA_DIR environment variable is not set.
 * Server-only: do not import this in browser code.
 */
export const DATA_DIR =
  (typeof process !== 'undefined' && process.env.DATA_DIR) || './data';
