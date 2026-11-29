import type { FastifyInstance } from "fastify";

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/health", async () => {
    return {
      status: "OK",
      application: "Rainha System Shell",
      version: "0.1.0",
      timestamp: new Date().toLocaleString(),
    };
  });
}
