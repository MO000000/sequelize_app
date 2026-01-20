import { sequelize } from "../connectionDB.js";
import { DataTypes } from "sequelize";
import { Model } from "sequelize";
import { UserModel } from "./user.model.js";

export class PostModel extends Model {}

PostModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: UserModel,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Post",
    timestamps: true,
    paranoid: true, // Enable Soft delete
  }
);
