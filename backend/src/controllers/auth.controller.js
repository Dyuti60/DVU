import { AuthService } from "../modules/auth/auth.service.js";

export class AuthController {
  static async register(req, res, next) {
    try {
      const userData = req.body;
      const user = await AuthService.register(userData);
      res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  }

  static async login(req, res, next) {
    try {
      const { username, password } = req.body;
      const result = await AuthService.login({ username, password });
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  static async refreshToken(req, res, next) {
    try {
      const { refreshToken } = req.body;
      const result = await AuthService.refreshAccessToken(refreshToken);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  // Optional logout endpoint to revoke refresh tokens
  static async logout(req, res, next) {
    try {
      const { refreshToken } = req.body;
      await AuthService.revokeRefreshToken(refreshToken);
      res.json({ message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  }

  static async initiatePasswordReset(req, res, next) {
    try {
      const { email } = req.body;
      const resetToken = await AuthService.initiatePasswordReset(email);
      // In a real app, send resetToken via email to the user here
      res.json({ message: "Password reset initiated. Check your email.", resetToken });
    } catch (err) {
      next(err);
    }
  }

  static async completePasswordReset(req, res, next) {
    try {
      const { token, newPassword } = req.body;
      await AuthService.completePasswordReset(token, newPassword);
      res.json({ message: "Password has been reset successfully." });
    } catch (err) {
      next(err);
    }
  }
}
