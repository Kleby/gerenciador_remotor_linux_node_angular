import type Database from "better-sqlite3";
import type { preHandlerHookHandler } from "fastify";
import { UserRole } from "../../plugins/auth.plugin.ts";
import { UserJWT } from "../../modules/user/types/user.type.ts";
declare module 'fastify'{
    interface FastifyInstance {
        "db": Database.Database;
        authenticate: preHandlerHookHandler;
        authorize:(roles: UserRole[])=> preHandlerHookHandler;
    }
}

declare module '@fatify/jwt' {
    interface FastifyJWT{
        "payload": {
            "sub": string;
            "username": string;
            "role": UserRole;
            "iss": string;
        };

        "user": UserJWT
    }
}