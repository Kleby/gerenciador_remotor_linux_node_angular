import { envData } from "./config/env.js";
import { buildApp } from "./app.js";

async function main(){
    const app = await buildApp();

    try {
        await app.listen({
            host: envData.APP_HOST,
            port: envData.APP_PORT,
        });

        app.log.info(`Rainha System Shell iniciado em http://${envData.APP_HOST}:${envData.APP_PORT}`);

    } catch (err) {
        app.log.error(err, "Falha ao iniciar o servidor!")
        process.exit(1);
    }

    const shutdown = async (signal: string)=>{
        app.log.info(`Recebido ${signal}. Encerrar o servidor...`);
        try {
            await app.close();
            process.exit(0);
        } catch (err) {
            app.log.error(err, "Falha durante o encerramento!");
            process.exit(1);
        }
    };

    process.on('SIGINT', ()=>void shutdown('SIGINT'));
    process.on('SIGTERM', ()=> void shutdown('SIGTERM'));
}


main();