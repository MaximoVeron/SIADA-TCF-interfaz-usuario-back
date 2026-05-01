import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

const initApp = async () => {
  try {
    await sequelize.authenticate();
    // await sequelize.sync();
    console.log("Connection has been established successfully.");
    startServer();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};
