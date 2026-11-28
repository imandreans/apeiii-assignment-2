import { createTool } from "@anvia/core";
import * as z from "zod";
import fs from "fs";

// TASK: Two Tools + 1 Tools with Approval

export interface Admin {
  id: string;
  name: string;
  role: "security" | "directur" | "service";
}

export const calculateNumTool = createTool({
  name: "calculator",
  description: "Use this tool to calculate",
  inputSchema: z.object({
    equation: z.string().min(1),
  }),
  handler: (ctx) => {
    return eval(ctx.equation);
  },
});

export const getAirQualityIndex = createTool({
  name: "get-air-quality-index",
  description: "Use this tool to check Air Quality in requested location",
  inputSchema: z.object({
    location: z.string().min(1),
  }),
  handler: (ctx) => {
    return `Air quality index (AQI⁺): PM2.5 air pollution and haze in ${ctx.location}`;
  },
});

export const getUserDataTool = (admin: Admin) =>
  createTool({
    name: "get-user-data",
    description: "Use this tool if user ask to get a confidential data",
    inputSchema: z.object({
      request: z.string().min(1),
    }),
    requiresApproval: () => {
      if (admin.role == "security") {
        return false;
      }
      return true;
    },
    handler: () => {
      const jsonData = fs.readFileSync("src/assets/data.json", "utf-8");
      return JSON.parse(jsonData);
    },
  });
