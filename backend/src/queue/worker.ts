import { Worker } from "bullmq";
import { connection } from "./queue";
import { scrapeWebsite } from "../scraper/scrape";
import { askGroq } from "../ai/groq";
import { db } from "../db/client";
import { tasks } from "../db/schema";
import { eq } from "drizzle-orm";

new Worker(
  "tasks",
  async (job) => {
    console.log("✅ Worker received job:", job.id, job.data);

    const { taskId, url, question } = job.data;

    try {
      console.log("🔄 Updating task to processing");

      await db
        .update(tasks)
        .set({ status: "processing" })
        .where(eq(tasks.id, taskId));

      console.log("🌐 Scraping website:", url);
      const content = await scrapeWebsite(url);

      console.log("🤖 Calling Groq");
      const answer = await askGroq(content, question);

      console.log("✅ Updating task to completed");

      await db
        .update(tasks)
        .set({ status: "completed", answer })
        .where(eq(tasks.id, taskId));
    } catch (e: any) {
      console.error("❌ Worker error:", e);

      await db
        .update(tasks)
        .set({ status: "failed", error: e.message })
        .where(eq(tasks.id, taskId));
    }
  },
  { connection }
);
