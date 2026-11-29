import type { FastifyInstance } from "fastify";

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get("/health/db", async (_, reply) => {
    try {
      await app.db.prepare("SELECT 1").get();

      return reply.status(200).send({
        status: "ok",
        application: "Rainha System Shell",
        version: "0.1.0",
        services: {
          api: "online",
          database: "connected",
        },
        timestamp: new Date().toLocaleString(),
      });
    } catch (err) {
      app.log.error(err, "Health Check do banco falhou!");
      return reply.status(503).send({
        status: "error",
        application: "Rainha System Shell",
        services: {
          api: "online",
          database: "disconnected",
        },
        timestamp: new Date().toLocaleString(),
      });
    }
  });

  app.get("/health/api", async () => {
    return {
      status: "OK",
      application: "Rainha System Shell",
      version: "0.1.0",
      timestamp: new Date().toLocaleString(),
    };
  });
}
