import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import noteRoute from "./Routes/noteRoute.js";
import authRoute from "./Routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/notes", noteRoute);
app.use("/api/auth", authRoute);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});