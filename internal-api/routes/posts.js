import express from "express";
import { initDB } from "../db/init.js";

const postsRouter = express.Router();

initDB().then((db) => {
  postsRouter.get("/", (req, res) => {
    db.all("SELECT * FROM posts").then(p => {
      if (p.length === 0) {
        fetch(`${BASE_URL}/external-api/posts`)
          .then(response => response.json())
          .then(data => {
          db.run(
            "INSERT INTO posts (id, title, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?)", 
            data.map(post => [post.id, post.title, post.content, post.createdAt, post.updatedAt])
          );
          return res.json(data);
        })
        .catch(error => {
          console.error(`Error fetching posts: ${error}`);
          return res.status(500).json({ error: "Failed to fetch posts." });
        });
      }

      const page = req.query.page || 1;
      const limit = req.query.limit || 10;
      const offset = (page - 1) * limit;
      const posts = p.slice(offset, offset + limit);
      const total = p.length;
      const totalPages = Math.ceil(total / limit);
      const hasNextPage = page < totalPages;
      const hasPreviousPage = page > 1;
      const nextPage = hasNextPage ? page + 1 : null;
      const previousPage = hasPreviousPage ? page - 1 : null;
      return res.json({
        posts,
        total,
        totalPages,
        hasNextPage,
        hasPreviousPage,
        nextPage,
        previousPage,
      });
    }).catch(error => {
      console.error(`Error fetching posts: ${error}`);
      return res.status(500).json({ error: "Failed to fetch posts." });
    });
  });
}).catch(error => {
  console.error(`Error initializing database: ${error}`);
  return res.status(500).json({ error: "Failed to initialize database." });
});


export default postsRouter;