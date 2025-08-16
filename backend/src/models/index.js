import { sequelize } from "../config/database.js";
import User from "./user.model.js";
import Job from "./job.model.js";
import JobResult from "./jobResult.model.js";
import ValidationRule from "./validationRule.model.js";
import DatabaseConnection from "./databaseConnection.model.js";
import SystemConfig from "./systemConfig.model.js";
import Log from "./log.model.js";
import RefreshToken from "./refreshToken.model.js";
// establish relationships

export { sequelize, User, Job, JobResult, ValidationRule, DatabaseConnection, SystemConfig, Log, RefreshToken };
