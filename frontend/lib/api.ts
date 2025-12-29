export const API = "http://localhost:4000";

export async function createTask(url: string, question: string) {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, question })
  });

  if (!res.ok) {
    throw new Error("Failed to create task");
  }

  return res.json();
}

export async function getTask(id: string) {
  const res = await fetch(`${API}/tasks/${id}`);
  return res.json();
}
