import { classifyIntent } from "../classifier";
import { runAgent } from "./agent.service";
import { client } from "./openai.service";

export async function chatService(input: string) {
  const intent = await classifyIntent(input);

  console.log("INTENT:", intent);

  // 🟢 NORMAL CHAT
  if (intent.type === "chat") {
    const res = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant.",
        },
        { role: "user", content: input },
      ],
    });

    return res.choices[0].message.content;
  }

  // 🔵 AGENT MODE
  return await runAgent(input);
}
