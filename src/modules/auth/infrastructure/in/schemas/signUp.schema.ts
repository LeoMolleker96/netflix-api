import { z } from "zod";

// Basic format: something@something.something, no spaces
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254; // RFC 5321

const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128; // avoids huge inputs that slow down hashing

// Validates the request body: shape AND business rules (formerly the Email and Password value objects)
export const signUpSchema = z.object({
  email: z
    .string({ error: "El email es obligatorio y debe ser texto" })
    // Normalizes before validating; the use case receives the email already normalized
    .trim()
    .toLowerCase()
    .max(EMAIL_MAX_LENGTH, { error: "Email inválido" })
    .regex(EMAIL_REGEX, { error: "Email inválido" }),

  password: z
    .string({ error: "La contraseña es obligatoria y debe ser texto" })
    .min(PASSWORD_MIN_LENGTH, {
      error: `Debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres`,
    })
    .max(PASSWORD_MAX_LENGTH, {
      error: `Debe tener como máximo ${PASSWORD_MAX_LENGTH} caracteres`,
    })
    .regex(/[A-Z]/, { error: "Debe tener una mayúscula" })
    .regex(/[0-9]/, { error: "Debe tener un número" })
    .regex(/[^A-Za-z0-9]/, { error: "Debe tener un carácter especial" }),
});

export type SignUpBody = z.infer<typeof signUpSchema>;
