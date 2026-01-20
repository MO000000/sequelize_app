import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("squelize_app", "root", "root", {
  dialect: "mysql",
  host: "127.0.0.1",
});

export const checkConnectionDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const checksyncDB = async () => {
  try {
    await sequelize.sync();
    console.log("All models were synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
