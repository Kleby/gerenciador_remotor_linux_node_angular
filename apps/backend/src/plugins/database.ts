import fp from "fastify-plugin";
import Database from "better-sqlite3";
import type { FastifyPluginAsync } from "fastify";

import { envData } from "../config/env.js";
import { runMigrations } from "../database/migrations/index.js"

import { mkdirSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const backendRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../");

const databasePath = isAbsolute(envData.DATABASE_PATH)
  ? envData.DATABASE_PATH
  : resolve(backendRoot, envData.DATABASE_PATH);

const databasePlugin: FastifyPluginAsync = async (app) => {
  mkdirSync(dirname(databasePath), { recursive: true });

  const db = new Database(databasePath);

  db.pragma("foreign_keys = ON");
  db.pragma("journal_mode = WAL");
  db.pragma("busy_timeout = 5000");
  db.pragma("synchronous = NORMAL");

  runMigrations(db);
  app.decorate('db', db);

  app.log.info({databasePath}, "Conexão com SQLite estabelecida!");

  app.addHook('onClose', async() =>{
    if (db.open){
        db.close();
        app.log.info('Conexão SQLite encerrada');
    }
  });
};

export default fp(databasePlugin, {
    name: 'database-plugin'
});
