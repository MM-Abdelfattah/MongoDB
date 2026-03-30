import mongoose from "mongoose";

const uri = "mongodb://localhost:27017/mongo";

mongoose
  .connect(uri)
  .then(() => console.log("Connected to Mongo"))
  .catch((error) => console.log("connection failed", error));
