import express from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validation.middleware.js";
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  logoutSchema,
  initiateResetSchema,
  completeResetSchema,
} from "../modules/auth/auth.validation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), AuthController.register);
router.post("/login", validate(loginSchema), AuthController.login);
router.post("/refresh-token", validate(refreshTokenSchema), AuthController.refreshToken);
router.post("/logout", validate(logoutSchema), AuthController.logout);
router.post("/password-reset/initiate", validate(initiateResetSchema), AuthController.initiatePasswordReset);
router.post("/password-reset/complete", validate(completeResetSchema), AuthController.completePasswordReset);

export default router;
