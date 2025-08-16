import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

/**
 * ValidationRule Model
 * Represents a validation rule for data quality checks.
 */
class ValidationRule extends Model {}

ValidationRule.init({
    id: {type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, allowNull:false},
    name: {type: DataTypes.STRING, allowNull:false},
    description: {type: DataTypes.TEXT, allowNull:true},
    rule_type: {type: DataTypes.ENUM("SCHEMA","DATA","BUSINESS"), allowNull:false},
    rule_defination: {type: DataTypes.JSONB, allowNull:false},
    severity: {type:DataTypes.ENUM("ERROR","WARNING","INFO"), defaultValue:"ERROR",allowNull:false},
    is_active: {type: DataTypes.BOOLEAN, allowNull:false, defaultValue:true},
    created_by: {type: DataTypes.UUID, allowNull:false, references:{
        model: 'users', // Assuming you have a users table
        key: 'id'
    }}
},{
    sequelize, modelName: "ValidationRule", timestamps: true, 
    createdAt: "created_at", updatedAt: "updated_at", 
    tableName: "validation_rules"
}
)
export default ValidationRule;