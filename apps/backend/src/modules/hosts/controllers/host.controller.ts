import type { FastifyRequest, FastifyReply } from "fastify";

import { createHostSchema, updateHostSchema, hostIdSchema } from "../schemas/hosts.schema.js";

import type { HostsService } from "../services/hosts.service.js";
import { HostRecord } from "../types/hosts.type.js";

export function createHostController(service: HostsService){
    return {
        list(_: FastifyRequest, reply: FastifyReply){
            const hosts = service.list();
            return reply.status(200).send({hosts})
        },

        getById(request: FastifyRequest, reply: FastifyReply){
            const params = hostIdSchema.safeParse(request.params);

            if(!params.success){
                return reply.status(400).send({
                    "error": "INVALID_HOST_ID",
                    "message": "Indentificador do Host é inválido"
                });
            }

            const host = service.getById(params.data.id);

            if(!host){
                return reply.status(404).send({
                    "error": "HOST_NOT_FOUND",
                    "message": "Host não encontrado"
                });
            }
            return reply.status(200).send({ host });
        },

        create(requets: FastifyRequest, reply: FastifyReply){
            const validation = createHostSchema.safeParse(requets.body);

            if(!validation.success){
                return reply.status(400).send({
                    "error": "INVALID_HOST_DATA",
                    "message": "Dados dos host inválidos",
                    "details": validation.error.issues.map((issue) => ({
                        "field": issue.path.join('.'),
                        "message": issue.message
                    })) 
                });
            }

            const host = service.create(validation.data);
            return reply.status(201).send({ host});
        },

        update(request: FastifyRequest, reply: FastifyReply){
            const params = hostIdSchema.safeParse(request.params);
            if(!params.success){
                return reply.status(400).send({
                    "error": "INVALID_HOST_ID",
                    "message": "Indentificador do host inválido!"
                });
            }
            const validation = updateHostSchema.safeParse(request.body);

            if(!validation.success){
                return reply.status(400).send({
                    "error":"INVALID_HOST_DATA",
                    "message": "Dados para atualização inválidos!",
                    "details": validation.error.issues.map(issue=> ({
                        "field": issue.path.join('.'),
                        "message": issue.message
                    }))
                });
            }

            const host = service.update(params.data.id, validation.data);

            if(!host){
                return reply.status(404).send({
                    "error": "HOST_NOT_FOUND",
                    "message": "Host não encontrado!"
                });
            }
            return reply.status(200).send({host});
        },

        delete(request: FastifyRequest, reply: FastifyReply){
            const params = hostIdSchema.safeParse(request.params);
            if(!params.success){
                return reply.status(400).send({
                    "error": "INVALID_HOST_ID",
                    "message": "Indentificador do host inválido"
                });
            }

            const host = service.delete(params.data.id);

            if(!host){
                return reply.status(404).send({
                    "error": "HOST_NOT_FOUND",
                    "message": "Host não encontrado"
                });
            }

            return reply.status(200).send({
                "message": "Host Removido com sucesso!",
                "hostId": host.id                
            });
        }
    }
}