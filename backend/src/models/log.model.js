import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Log extends Model {}

Log.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: true,
      comment: "User who performed the action; null for system logs",
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
      comment: "Action name, e.g., 'create_job', 'login', etc.",
    },
    target_type: {
      type: DataTypes.STRING,
      allowNull: true,
      comment: "Entity type affected, e.g., 'Job', 'User'",
    },
    target_id: {
      type: DataTypes.UUID,
      allowNull: true,
      comment: "ID of the target entity affected",
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: "Detailed log message or error stack",
    },
    severity: {
      type: DataTypes.ENUM("INFO", "WARN", "ERROR"),
      defaultValue: "INFO",
      allowNull: false,
    },
    meta: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: "Additional metadata as JSON",
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "Log",
    tableName: "logs",
    timestamps: false,
    underscored: true,
    comment: "Application logs for audit and error tracking",
  }
);

export default Log;
