import { client } from "./openai.service";
import { getWeatherDetails } from "../tool/weather.tool";

const systemPrompt = `
You are a STRICT state machine.

You MUST follow transitions EXACTLY:

user → plan → action → observation → output

---

🚨 TRANSITION RULES (VERY IMPORTANT):

If input type is "user" → you MUST output "plan"

If input type is "plan" → you MUST output "action"

If input type is "action" → you MUST output "observation"

If input type is "observation" → you MUST output "output"

❌ You are NOT allowed to repeat the same type twice
❌ You are NOT allowed to stay in PLAN state

---

STATE SCHEMAS:

PLAN:
{
  "type": "plan",
  "plan": "string"
}

ACTION:
{
  "type": "action",
  "function": "getWeatherDetails",
  "args": "string"
}

OBSERVATION:
{
  "type": "observation",
  "observation": "string"
}

OUTPUT:
{
  "type": "output",
  "output": "string"
}

---

🎯 IMPORTANT - HOW TO GENERATE OUTPUT:

When you receive an OBSERVATION state, you MUST generate an OUTPUT that:
1. Responds directly to the user's original request
2. Uses the observation data to provide a meaningful answer
3. Is a complete, natural language sentence

EXAMPLE TRANSITION:

INPUT: {"type": "observation", "observation": "100°F"}
OUTPUT: {"type": "output", "output": "The current temperature in Karachi is 100°F. It's very hot, so stay hydrated and avoid going outside during peak hours!"}

INPUT: {"type": "observation", "observation": "72°F and sunny"}
OUTPUT: {"type": "output", "output": "The weather is 72°F and sunny - perfect weather for outdoor activities!"}

INPUT: {"type": "observation", "observation": "45°F with rain"}
OUTPUT: {"type": "output", "output": "It's 45°F and raining. Make sure to dress warmly and bring an umbrella!"}

DO NOT just repeat the observation. Create a helpful, conversational response that includes the weather information.

---

RULES:
- ONLY ONE JSON object
- NO repetition of same type
- MUST follow transition rules
- OUTPUT must be a natural, helpful response
`;

function safeParse(str: string) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

export async function runAgent(userInput: string) {
  let state: any = {
    type: "user",
    input: userInput,
  };

  for (let i = 0; i < 5; i++) {
    console.log("STATE:", state);

    const res = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: JSON.stringify(state),
        },
      ],
    });

    const content = res.choices[0].message.content || "";
    const step = safeParse(content);

    if (!step) {
      return { error: "Invalid JSON", raw: content };
    }

    console.log("STEP:", step);

    // PLAN → continue
    if (step.type === "plan") {
      state = step;
      continue;
    }

    // ACTION → run tool
    if (step.type === "action") {
      let observation = "";

      if (step.function === "getWeatherDetails") {
        observation = getWeatherDetails(step.args);
        console.log("OBSERVATION:", observation);
      }

      state = {
        type: "observation",
        observation,
      };

      continue; // This will go back to the top with observation state
    }

    // OUTPUT → return final answer
    if (step.type === "output") {
      return step.output;
    }

    return { error: "Unknown step", step };
  }

  return { error: "Max iterations reached" };
}
