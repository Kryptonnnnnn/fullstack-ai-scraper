import { Router } from "express";
import { db } from "../db/client";
import { tasks } from "../db/schema";
import { taskQueue } from "../queue/queue";
import { eq } from "drizzle-orm";

export const router = Router();

router.post("/", async (req, res) => {
  const { url, question } = req.body;

  const [task] = await db.insert(tasks).values({
    url,
    question,
    status: "pending"
  }).returning();

  await taskQueue.add("process", {
    taskId: task.id,
    url,
    question
  });

  res.json(task);
});

router.get("/:id", async (req, res) => {
  const task = await db.query.tasks.findFirst({
    where: eq(tasks.id, req.params.id)
  });

  res.json(task);
});
