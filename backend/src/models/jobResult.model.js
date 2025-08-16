import { sequelize } from "../config/database";
import { DataTypes, Model } from "sequelize";

/**
 * JobResult Model
 * Represents the result of a job execution.
 */ 

class JobResult extends Model {}

JobResult.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    job_id: { type: DataTypes.UUID, allowNull: false, references: {
        model: 'jobs', // Assuming you have a jobs table
        key: 'id'
    }}, 
    rule_id: { type: DataTypes.UUID, allowNull: false, references: {
        model: 'validation_rules', // Assuming you have a validation_rules table
        key: 'id'
    }},
    source_table: { type: DataTypes.STRING, allowNull: false },
    target_table: { type: DataTypes.STRING, allowNull: false },
    result_type: { type: DataTypes.ENUM('SCHEMA', 'DATA', 'BUSINESS'), allowNull: false },
    status: { type: DataTypes.ENUM('PASS', 'FAIL', 'WARNING'), allowNull: false },
    details: { type: DataTypes.JSONB, allowNull: true },
    metrics: { type: DataTypes.JSONB, allowNull: true },
    execution_time: { type: DataTypes.INTEGER, allowNull: true }    
},{
    sequelize, modelName: "JobResult", timestamps: true, 
    createdAt: "created_at", updatedAt: "updated_at",
    tableName: "job_results"
})

export default JobResult;