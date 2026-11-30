import type { FastifyPluginAsync } from "fastify";

import { createUserRepository } from "../../user/repositories/users.repository.js";
import { createAuthService } from "../services/auth.service.js";
import { createAuthController } from "../controllers/auth.controller.js";

const authRoutes: FastifyPluginAsync = async(app)=> {
    const useRepository = createUserRepository(app.db);

    const authService = createAuthService( useRepository, app.jwt);
    const authController = createAuthController(authService);

    app.post("/auth/login", authController.login);
}

export default authRoutes;