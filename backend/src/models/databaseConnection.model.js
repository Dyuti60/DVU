import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

/**
 * DatabaseConnection Model
 * Represents a connection to a database.
 */

class DatabaseConnection extends Model {}

DatabaseConnection.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, unique:true, allowNull: false },
    type: { type: DataTypes.ENUM("POSTGRESQL", "MYSQL", "SQLSERVER", "ORACLE", "MONGODB"), allowNull: false },
    connection_string: { type: DataTypes.STRING, allowNull: false },
    host: { type: DataTypes.STRING, allowNull: false },
    port: { type: DataTypes.INTEGER, allowNull: false },
    username: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    schema: { type: DataTypes.STRING, allowNull: true },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true, allowNull: false },
    created_by: { type: DataTypes.UUID, allowNull: false, 
        references: {
            model: 'users', // Assuming you have a users table
            key: 'id'
            }
        }   
    },
    {
    sequelize, modelName: "DatabaseConnection", timestamps: true, 
    createdAt: "created_at", updatedAt: "updated_at",
    tableName: "database_connections"
    }
)

export default DatabaseConnection;