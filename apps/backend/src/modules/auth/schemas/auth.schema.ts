import { object, string, output } from 'zod';

export const loginSchema = object({
    username: string().trim().min(3).max(64),
    password: string().min(1, 'Senha Obrigatória').max(128)
});

export type LoginInput = output<typeof loginSchema>;