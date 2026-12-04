import { number, object, string, enum as enum_, coerce, output } from "zod";


const hostnameSchema = 
    string().trim()
    .min(1, "Hostname ou IP obrigatório!").max(253, "Hostname muito longo")
    .refine( 
        (value) => !/\s/.test(value),
        "Hostname não pode conter espaços"
    );

export const createHostSchema = object({
    name: string().trim().min(2).max(100),
    hostname: hostnameSchema,
    description: string().trim().max(500).optional().nullable(),
    ssh_port: number().int().min(1).max(65535).default(22),
    ssh_username: string().trim().min(1, "O usuário de acesso deve ter um nome!").max(65),
    auth_method: enum_(["private_key", "password", "agent"]).default("private_key"),
    os_type: string().trim().max(100).optional().nullable()
});

export const updateHostSchema = createHostSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    "Informe ao menos um campo para atualizar"
);

export const hostIdSchema = object({
    id: coerce.number().int().positive()
});

export type CreateHostInput = output<typeof createHostSchema>

export type  UpdateHostInput = output<typeof updateHostSchema>