import Fastify from "fastify";
import cors from "@fastify/cors";

import { envData } from "./config/env.js";
 
import databasePlugin  from './plugins/database.js'
import jwtPlugin from "./plugins/jwt.js";
import authPlugin from "./plugins/auth.plugin.js";


import { loggerOptions } from "./plugins/logger.js";
import { healthRoutes } from "./modules/health/health.router.js";

import authRoutes from "./modules/auth/routers/auth.router.js";
import hostRoutes from "./modules/hosts/routes/host.router.js";



export async function buildApp(){
    const app = Fastify({
        logger: loggerOptions,
    });

    await app.register(cors, {
        origin: envData.FRONTEND_URL,
    }) ;

    await app.register(databasePlugin);
    await app.register(jwtPlugin);
    await app.register(authPlugin)

    await app.register(healthRoutes);
    await app.register(authRoutes);
    await app.register(hostRoutes);

    app.get("/", async () => {
        return {
            name: "Rainha System Shell",
            version: "1.0.1",
            message: "API Funcionando"
        }
    });

    console.log("ROtas registradas")
    console.log(app.printRoutes())

    return app;
}