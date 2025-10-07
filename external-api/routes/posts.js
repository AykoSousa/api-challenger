import express from "express";

const postsRouter = express.Router();

postsRouter.get("/", (req, res) => {
  // Mock 5000 random posts
  const posts = Array.from({ length: 5000 }, () => {
    return {
      id: Math.random().toString(36).substring(2, 15),
      title: `Post ${Math.random().toString(36).substring(2, 15)}`,
      content: `Content ${Math.random().toString(36).substring(2, 15)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  });
  
  // Set interval to await 15 seconds and then send the posts
  setTimeout(() => {
    res.json(posts);
  }, 15000);
});

export default postsRouter;