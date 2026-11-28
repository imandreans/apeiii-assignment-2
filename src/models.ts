import { OpenAIClient } from "@anvia/openai";
const baseUrl = Bun.env.OPENAI_BASE_URL;
const apiKey = Bun.env.OPENAI_API_KEY;

if (!baseUrl || !apiKey) {
  throw new Error("Set OPENAI_BASE_URL and OPENAI_API_KEY in .env");
}

const client = new OpenAIClient({ baseUrl, apiKey });

//get safe models
const ALLOWED_MODELS = new Set(["gpt-5.6-luna", "openai-gpt-oss-120b"]);

export function getSafeModel(modelId: string) {
  if (!ALLOWED_MODELS.has(modelId)) {
    throw new Error(`Model not allowed: ${modelId}`);
  }
  return client.completionModel({ modelId, api: "responses" });
}

// reasoning Effort
// const model = client.completionModel({
//   modelId: "gpt-6-cyber",
//   api: "chat",
// });
