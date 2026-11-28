import { createLoggerObserver } from "@anvia/logger";
import { lens, tracing } from "./lens";
import { getSafeModel } from "./models";
import { fileLogger } from "./logger";
import {
  type Admin,
  calculateNumTool,
  getUserDataTool,
  getAirQualityIndex,
} from "./tools";
import { Agent } from "@anvia/core";

const admin: Admin = {
  id: "1",
  name: "elliot",
  role: "security",
};

const getUserData = getUserDataTool(admin);

const agent = new Agent({
  id: "my-assistant",
  model: getSafeModel("gpt-5.6-luna"),
  instructions: "You are a helpful assistant",
  maxTurns: 10,
  tools: [calculateNumTool, getUserData, getAirQualityIndex],
  controls: {
    reasoningEffort: "high",
  },
  observability: {
    observers: {
      lens: tracing,
      file: createLoggerObserver({ logger: fileLogger }),
    },
    primaryTrace: "lens",
  },
});

try {
  let response = await agent.generate({
    prompt: `Do these tasks for me:
      1. Calculate 5 + 10 * 9 / 2
      2. get budi santoso email
      3. Get Air quality information in Yogyakarta`,
    toolConcurrency: 3,
    trace: {
      name: "chat-agent",
      sessionId: "test11",
      userId: "1",
    },
  });
  console.log(response.text);
  await lens.flush();
} finally {
  lens.close();
}
