export async function askGroq(content: string, question: string) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "groq/compound-mini",
      messages: [
        {
          role: "system",
          content:
            "Answer ONLY using the provided website content. If answer not found, say so."
        },
        {
          role: "user",
          content: `Website Content:\n${content}\n\nQuestion:\n${question}`
        }
      ]
    })
  });

  const data = await res.json();
  return data.choices[0].message.content;
}
