import bcrypt from "bcrypt";
const SALT_ROUNDS = 12;

/** 
 * Utility functions for password hashing and comparison.
 * Uses bcrypt for secure password handling. 
 **/

export const hashPassword = pw => bcrypt.hash(pw, SALT_ROUNDS);
export const comparePassword = (pw, hash) => bcrypt.compare(pw, hash);
