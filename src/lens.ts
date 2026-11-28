import { LensClient } from "@anvia/lens";
export const lens = new LensClient({
  baseUrl: Bun.env.ANVIA_LENS_BASE_URL,
  serviceName: "smith",
  environment: "local",
});
export const tracing = lens.observer({ captureMode: "full" });
