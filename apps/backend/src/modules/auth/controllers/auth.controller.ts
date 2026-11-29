import type { FastifyRequest, FastifyReply } from "fastify";
import { loginSchema } from "../schemas/auth.schema.js";
import { error } from "node:console";

interface AuthService { 
    login(username: string, password: string):Promise<unknown>;
}

export function createAuthController(authService: AuthService){
    return {
        async login(request: FastifyRequest, reply: FastifyReply){
            const validation = loginSchema.safeParse(request.body);

            if(!validation.success){
                return reply.status(400).send({
                    error: "INVALID_INPUT",
                    message: "Dados de login inválidos"
                });
            }

            const { username, password} = validation.data;

            const result = await authService.login(username, password);
            
            if(!result){
                return reply.status(401).send({
                    error: 'INVALID_CREDENTIALS',
                    message: 'Usuário ou senha inválidas' 
                })
            }
            return reply.status(200).send(result)
        }
    }
}