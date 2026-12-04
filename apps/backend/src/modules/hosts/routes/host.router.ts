import type { FastifyPluginAsync } from "fastify";

import { createHostRepository } from "../repositories/hosts.repository.js";
import { createHostService } from "../services/hosts.service.js";
import { createHostController } from "../controllers/host.controller.js";

const hostRoutes: FastifyPluginAsync = async (app) => {
  const repository = createHostRepository(app.db);
  const service = createHostService(repository);
  const controller = createHostController(service);

  app.get(
    "/hosts",
    {
      preHandler: [
        app.authenticate,
        app.authorize(["admin", "operator", "viewer"]),
      ],
    },
    controller.list,
  );

  app.get(
    "/hosts/:id",{preHandler: [ app.authenticate, app.authorize(["admin", "operator", "viewer"]),],
    },
    controller.getById,
  );

  app.post("/hosts", { preHandler: [ app.authenticate, app.authorize(["admin"])]}, controller.create);

  app.patch(
    "/hosts/:id", { preHandler: [app.authenticate, app.authorize(["admin"])]},
    controller.update
    );

    app.delete("/hosts/:id", { preHandler: [app.authenticate, app.authorize(["admin"])]}, controller.delete);

};

export default hostRoutes;
