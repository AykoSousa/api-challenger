import express from "express";
import postsRouter from "./routes/posts.js";
import "./jobs/updateDB.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use("/internal-api/posts", postsRouter);

app.listen(PORT, () => {
  console.log("Internal server running!🚀");
});