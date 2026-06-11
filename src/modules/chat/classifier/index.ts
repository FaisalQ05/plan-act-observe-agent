import { client } from "../service/openai.service";

const SYSTEM_PROMPT = `
    Classify the user input. 
    Return ONLY JSON:
    {"type":"chat"} → normal conversation (hello, hi, thanks)
    {"type":"agent"} → needs tools (weather, temperature, etc)`;

export async function classifyIntent(input: string) {
  const res = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      { role: "user", content: input },
    ],
  });

  try {
    return JSON.parse(res.choices[0].message.content || "");
  } catch {
    return { type: "chat" };
  }
}
