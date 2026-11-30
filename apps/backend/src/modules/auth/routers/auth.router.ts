import type { FastifyPluginAsync } from "fastify";

import { createUserRepository } from "../../user/repositories/users.repository.js";
import { createAuthService } from "../services/auth.service.js";
import { createAuthController } from "../controllers/auth.controller.js";
import { UserAuth } from "../../user/types/user.type.js";

const authRoutes: FastifyPluginAsync = async (app) => {
  const useRepository = createUserRepository(app.db);

  const authService = createAuthService(useRepository, app.jwt);
  const authController = createAuthController(authService);

  //rota pública
  app.post("/auth/login", authController.login);
 //rota protegida => Usuário autenticado
  app.get("/auth/me", {
    preHandler: [app.authenticate],
  }, async (request) => {

    const requestUser = request.user as UserAuth;
      console.log("request.user auth router")
    console.log(request.user)
    return {
        user: {
            "id": Number(requestUser.sub),
            "username": requestUser.username,
            "role": requestUser.role
        }
    }
  });

  // rota para administrador
  app.get("/auth/admin-check", {
    preHandler: [ app.authenticate, app.authorize(['admin'])]
  }, async (request)=> {
    const requestUser = request.user as UserAuth;
    return { "message": `Acesso administrativo autorizado! Bem vindo! Administrador ${requestUser.username} `}
   });
};


export default authRoutes;