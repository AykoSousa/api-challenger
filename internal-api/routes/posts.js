import express from "express";
import { initDB } from "../db/init.js";

const postsRouter = express.Router();

initDB().then((db) => {
  postsRouter.get("/", (req, res) => {
    // Get the posts from the external API
    db.all("SELECT * FROM posts").then(posts => {
      res.json(posts);
    }).catch(error => {
      console.error(`Error fetching posts: ${error}`);
      res.status(500).json({ error: "Failed to fetch posts." });
    });
  });
}).catch(error => {
  console.error(`Error initializing database: ${error}`);
  res.status(500).json({ error: "Failed to initialize database." });
});


export default postsRouter;