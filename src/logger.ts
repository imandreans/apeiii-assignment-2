import { createPinoLogger } from "@anvia/logger";

export const fileLogger = createPinoLogger({
  name: "worker",
  filePath: "./logs/anvia.ndjson",
});
