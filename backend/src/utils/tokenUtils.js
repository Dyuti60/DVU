import jwt from "jsonwebtoken";

/**
 * Utility functions for generating and verifying JWT tokens.
 */

export const generateToken = (user, expiresIn = "24h") =>
  jwt.sign({ id: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn });
