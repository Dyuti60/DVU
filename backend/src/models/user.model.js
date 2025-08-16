import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class User extends Model {}
/**
 * User model representing a user in the system.
 * Contains fields for username, email, password, role, and account status.
 */

User.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("ADMIN", "USER", "VIEWER"), defaultValue: "USER" },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  last_login: DataTypes.DATE
}, 
{
  sequelize, modelName: "User", timestamps: true, 
  createdAt: "created_at", updatedAt: "updated_at", 
  tableName: "users"
});
export default User;
