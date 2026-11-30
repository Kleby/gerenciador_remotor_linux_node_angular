import fp from "fastify-plugin";
import jwt from "@fastify/jwt";
import type { FastifyPluginAsync } from "fastify";

import { envData } from "../config/env.js";

const jwtPlugin: FastifyPluginAsync = async (app) => {
    await app.register(jwt, {
        secret: envData.JWT_SECRET,
        sign:{
            expiresIn: envData.EXPIRESIN,
            iss: 'rainha_system_shell'
        },
        verify:{
            allowedIss: 'rainha_system_shell'
        }
    });
}

export default fp(jwtPlugin, {
    name: 'jwt-plugin'
})