/**
 * Domain model types — thin wrappers over DB rows with any computed fields.
 * Import these in the web app instead of raw DB row types.
 */

import type { Tables } from './database';

export type UserProfile = Tables<'profiles'>;
