import OpenAI from "openai";
import { env } from "src/config";

export const client = new OpenAI({
  apiKey: env.GROQAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});
