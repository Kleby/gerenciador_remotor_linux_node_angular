import type { HostsRepository } from "../repositories/hosts.repository.js";
import { CreateHostData, UpdateHostData } from "../types/hosts.type.js";

export function createHostService (repoitory: HostsRepository){
    return {
        list(){
            return repoitory.findAll();
        },

        getById(id: number){
            return  repoitory.findById(id) ?? null;
        },

        create(data: CreateHostData){
            const result = repoitory.create(data);
            return repoitory.findById(Number(result.lastInsertRowid));
        },

        update(id: number, data: UpdateHostData){
            const updated = repoitory.update(id, data);

            if(!updated){
                return null;
            }

            return repoitory.findById(id) ?? null;
        },

        delete(id: number){
            const host = repoitory.findById(id);
            if(!host){
                return null;
            }
            repoitory.delete(id);
            return host;
        },
    };
}

export type HostsService = ReturnType<typeof createHostService>;
