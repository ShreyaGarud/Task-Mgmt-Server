const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_Name,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    // DO NOT use alter:true
    await sequelize.sync({alert:true});

    console.log("Models synchronized successfully");
  } catch (error) {
    console.log("Database connection error:", error);
  }
}

module.exports = {
  sequelize,
  connectDB,
};