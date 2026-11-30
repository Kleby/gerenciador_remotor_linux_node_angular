import  {config}  from "dotenv";
import { object, enum as enum_, string, coerce, url, prettifyError} from "zod"

config();

const encSchema = object({
    NODE_ENV: enum_(['development', 'production', 'test']).default("development"),
    APP_HOST: string().default(process.env.APP_HOST!.toString()),
    APP_PORT: coerce.number().int().min(1).max(65535).default(Number(process.env.APP_PORT)),
    JWT_SECRET: string().min(32, "O JWT_SECRET deve ter no mínimo 32 caracteres!"),
    FRONTEND_URL: url().default(process.env.FRONTEND_URL!.toString()),
    DATABASE_PATH: string().min(1).default(process.env.DATABASE_PATH!.toString()),
    EXPIRESIN: string().default(process.env.EXPIRESIN!.toString())
});

const parsedEnv = encSchema.safeParse(process.env);

if(!parsedEnv.success){
    console.error("**********************************************")
    console.error("***  CONFIGURAÇÕES DE AMBIENTE INVÁLIDAS   ***");
    console.error("**********************************************\n");
    console.error("Error: ", prettifyError(parsedEnv.error))
    console.error("**********************************************\n");
    process.exit(1);
};

export const envData = parsedEnv.data;