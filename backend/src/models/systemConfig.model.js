import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

/**
 * SystemConfig Model
 * Represents system-wide configuration settings.
 */

class SystemConfig extends Model {}

SystemConfig.init({
    key: { type: DataTypes.STRING, unique: true, allowNull: false },
    value: {type: DataTypes.TEXT, allowNull: false},
    description: { type: DataTypes.TEXT, allowNull: true },
    is_sensitive: { type: DataTypes.BOOLEAN, defaultValue: false, allowNull: false },
    updated_by: { type: DataTypes.UUID, allowNull: true,
        references: {
            model: 'users', // Assuming you have a users table
            key: 'id'
        },
    }
},{
    sequelize, modelName: "SystemConfig", timestamps: true, 
    createdAt: "created_at", updatedAt: "updated_at",
    tableName: "system_config"
})
export default SystemConfig;
