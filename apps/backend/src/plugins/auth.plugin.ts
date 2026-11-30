import fp from "fastify-plugin";
import type { FastifyPluginAsync, FastifyRequest, FastifyReply } from "fastify";
import { UserAuth } from "../modules/user/types/user.type.js";

export type UserRole = "admin" | "operator" | "viewer";


const authPlugin: FastifyPluginAsync = async (app) => {
  app.decorate(
    "authenticate",
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        return await request.jwtVerify();
      } catch (err) {
        return reply.status(401).send({
          error: "UNAUTHORIZED",
          message: "Autenticação necessária ou token inválido.",
        });
      }
    },
  );

  app.decorate(
    "authorize",
    (roles: UserRole[]) =>
      async (request: FastifyRequest, reply: FastifyReply) => {
        const requestUser = request.user as UserAuth;
        if (!requestUser) {
          return reply.status(401).send({
            error: "UNAUTHORIZED",
            message: "Autenticação necessária ou token inválido.",
          });
        }
        console.log("request.user auth plugin");
        console.log(request.user);
        if(requestUser && requestUser.role && !roles.includes(requestUser.role)){ 
            return reply.status(403).send({
                "error": "FORBIDDEN",
                "message": "Você não possui permissão para está operação!"
            });
        }
      },
  );
};

export default fp(authPlugin, {
  name: "auth-plugin",
  dependencies: ["jwt-plugin"],
});
