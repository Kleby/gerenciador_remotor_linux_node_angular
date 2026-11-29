import Fastify from "fastify";
import cors from "@fastify/cors";

import { envData } from "./config/env.js"; 
import { loggerOptions } from "./plugins/logger.js";
import { healthRoutes } from "./modules/health/health.router.js";
import databasePlugin  from './plugins/database.js'

export async function buildApp(){
    const app = Fastify({
        logger: loggerOptions,
    });

    await app.register(cors, {
        origin: envData.FRONTEND_URL,
    }) ;

    await app.register(databasePlugin);
    
    await app.register(healthRoutes);

    app.get("/", async () => {
        return {
            name: "Rainha System Shell",
            version: "1.0.1",
            message: "API Funcionando"
        }
    });

    return app;
}