import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Job extends Model {}

Job.init({
    id: {type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey},
    name: {type: DataTypes.STRING, allowNull: false},
    description: {type: DataTypes.TEXT, allowNull: true},
    configuration: {type: DataTypes.JSONB, allowNull: false},
    status: {type: DataTypes.ENUM("PENDING","RUNNING","COMPLETED","FAILED","CANCELLED"), defaultValue: "PENDING", allowNull:false},
    progress: {type: DataTypes.INTEGER, defaultValue:0, max:100, min:0, allowNull:false},
    start_time:{type: DataTypes.timestamp, allowNull:true},
    end_time:{type: DataTypes.timestamp, allowNull:true},
    results: {type: DataTypes.JSONB, allowNull:true},
    error_message: {type: DataTypes.TEXT, allowNull:true},
    nifi_flow_id: {type: DataTypes.STRING, allowNull:true},
    spark_job_id: {type: DataTypes.STRING, allowNull:true},
    created_by: {type: DataTypes.UUID, allowNull:false}
},{
    sequelize, modelName: "Job", timestamps: true, 
    createdAt: "created_at", updatedAt: "updated_at", 
    tableName: "jobs"
})

export default Job;