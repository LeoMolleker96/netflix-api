import z from "zod";
import { PASSWORD_MAX_LENGTH } from "./signUp.schema.js";

export const signInSchema = z.object({
  email: z
    .string({ error: "El email es obligatorio" })
    .trim()
    .toLowerCase()
    .min(1, { error: "El email es obligatorio" }),
  password: z
    .string({ error: "La contraseña es obligatoria" })
    .max(PASSWORD_MAX_LENGTH, { error: "La contraseña es inválida" }),
});
