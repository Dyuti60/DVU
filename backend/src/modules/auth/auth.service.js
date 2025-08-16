import { User, RefreshToken } from "../../models/index.js";
import { hashPassword, comparePassword } from "../../utils/passwordUtils.js";
import { generateToken } from "../../utils/tokenUtils.js";
import crypto from "crypto";

export class AuthService {
  /**
   * Register new user with validation and password hashing.
   * Throws error if username/email exists.
   */
  static async register({ username, email, password, role = "USER" }) {
    if (await User.findOne({ where: { username } })) {
      throw new Error("Username already exists");
    }
    if (await User.findOne({ where: { email } })) {
      throw new Error("Email already exists");
    }

    const hashed = await hashPassword(password);
    const newUser = await User.create({
      username,
      email,
      password: hashed,
      role,
    });

    const { password: _pw, ...userData } = newUser.get({ plain: true });
    return userData;
  }

  /**
   * Authenticate user and return JWT tokens.
   */
  static async login({ username, password }) {
    const user = await User.findOne({ where: { username } });
    if (!user) {
      throw new Error("Invalid username or password");
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      throw new Error("Invalid username or password");
    }

    const accessToken = generateToken(user, "15m");
    const refreshToken = await this.createRefreshToken(user.id);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }

  /**
   * Generate and save a new refresh token in DB.
   */
  static async createRefreshToken(userId) {
    const token = crypto.randomBytes(64).toString("hex");
    const expiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await RefreshToken.create({
      token,
      userId,
      expiryDate: expiry,
    });

    return token;
  }

  /**
   * Refresh access token given a valid refresh token.
   */
  static async refreshAccessToken(refreshTokenValue) {
    const tokenRecord = await RefreshToken.findOne({ where: { token: refreshTokenValue } });
    if (!tokenRecord) {
      throw new Error("Invalid refresh token");
    }

    if (tokenRecord.expiryDate < new Date()) {
      await tokenRecord.destroy(); // Automatically remove expired token
      throw new Error("Refresh token expired");
    }

    const user = await User.findByPk(tokenRecord.userId);
    if (!user) {
      await tokenRecord.destroy(); // Clean up dangling token
      throw new Error("User not found for refresh token");
    }

    // Optionally invalidate old refresh token for one-time use
    await tokenRecord.destroy();

    const newRefreshToken = await this.createRefreshToken(user.id);
    const accessToken = generateToken(user, "15m");

    return {
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }

  /**
   * Revoke / logout refresh token explicitly.
   */
  static async revokeRefreshToken(refreshTokenValue) {
    await RefreshToken.destroy({ where: { token: refreshTokenValue } });
  }

  /**
   * Start password reset flow by creating a reset token.
   * Save token and expiry to user's record (you need to add fields).
   */
  static async initiatePasswordReset(email) {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error("Email not registered");
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetExpiry = Date.now() + 3600000; // 1 hour validity

    // It's assumed your User model has passwordResetToken & passwordResetExpires fields
    user.passwordResetToken = resetToken;
    user.passwordResetExpires = new Date(resetExpiry);
    await user.save();

    return resetToken;
  }

  /**
   * Complete password reset by verifying token and updating password.
   */
  static async completePasswordReset(token, newPassword) {
    const user = await User.findOne({
      where: {
        passwordResetToken: token,
        passwordResetExpires: { [Op.gt]: new Date() },
      },
    });

    if (!user) {
      throw new Error("Invalid or expired reset token");
    }

    user.password = await hashPassword(newPassword);
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    return true;
  }
}
