import type Database from "better-sqlite3";
import { CreateHostData, HostRecord, UpdateHostData } from "../types/hosts.type.js";

export function createHostRepository(db: Database.Database) {
  const findAll = db.prepare(
    ` SELECT * FROM hosts ORDER BY name COLLATE NOCASE ASC`,
  );

  const findById = db.prepare(`SELECT * FROM hosts WHERE id = ?`);

  const insertHost = db.prepare(`
            INSERT INTO hosts ( 
                name, hostname, description, ssh_port, ssh_username, auth_method, os_type)
            VALUES(@name, @hostname, @description, @ssh_port, @ssh_username, @auth_method, @os_type)
        `);

  const deleteHost = db.prepare("DELETE FROM hosts  WHERE id = ?");

  const updateHost = db.prepare(`
            UPDATE hosts 
            SET    
                name = @name,
                hostname = @hostname,
                description = @description,
                ssh_port = @ssh_port,
                ssh_username = @ssh_username,
                auth_method = @auth_method,
                os_type = @os_type,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = @id       
        `);

    return {
        findAll(){
            return findAll.all() as HostRecord[];
        },

        findById(id: number){
            return findById.get(id) as HostRecord | undefined;
        } ,

        create(data: CreateHostData){
            return insertHost.run({
                ...data,
                description: data.description ?? null,
                os_type: data.os_type ?? null
            });
        },

        update(id: number, data: UpdateHostData){
            const currentHost = findById.get(id) as HostRecord | undefined;

            if(!currentHost){
                return false;
            }

            updateHost.run({
                id,
                name: data.name ?? currentHost.name,
                hostname: data.hostname ?? currentHost.hostname,
                description: data.description === undefined ?  currentHost.description : data.description,
                ssh_port: data.ssh_port ?? currentHost.ssh_port,
                ssh_username: data.ssh_username ?? currentHost.ssh_username,
                auth_method: data.auth_method ?? currentHost.auth_method,
                os_type: data.os_type === undefined ? currentHost.os_type : data.os_type,
            });
            return true;
        },

        delete(id: number){
            return deleteHost.run(id);
        }

    }
}


export type HostsRepository = ReturnType<typeof createHostRepository>;