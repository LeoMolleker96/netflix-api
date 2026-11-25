import { z } from "zod";

// A JWT is a few hundred characters; the limit avoids absurdly large inputs
const REFRESH_TOKEN_MAX_LENGTH = 2048;

export const refreshSchema = z.object({
  refreshToken: z
    .string({ error: "El refresh token es obligatorio" })
    .min(1, { error: "El refresh token es obligatorio" })
    .max(REFRESH_TOKEN_MAX_LENGTH, { error: "Refresh token inválido" }),
});
