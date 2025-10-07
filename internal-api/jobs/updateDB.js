import cron from "node-cron";
import { initDB } from "../db/init.js";

const BASE_URL = process.env.BASE_URL;

cron.schedule("*/2 * * * *", async () => {
  console.log(`[${new Date().toISOString()}] 🕒 Starting post synchronization...`);

  try {
    const db = await initDB();

    // Fetch the data from the external API
    const response = await fetch(`${BASE_URL}/external-api/posts`);
    const data = await response.json();

    // Insert the data into the database
    for (const post of data) {
      await db.run(
        `INSERT INTO posts (id, title, content, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?)`,
        [
          post.id,
          post.title,
          post.content,
          post.createdAt,
          post.updatedAt,
        ]
      );
    }

    console.log(`✅ ${data.length} posts synchronized successfully!`);

    // Clear the table where createdAt is less than 2 minutes ago
    await db.run(`DELETE FROM posts WHERE created_at < ?`, [new Date(Date.now() - 2 * 60 * 1000)]);
  } catch (error) {
    console.error(`❌ Error during the cron job: ${error}`);
  }
});