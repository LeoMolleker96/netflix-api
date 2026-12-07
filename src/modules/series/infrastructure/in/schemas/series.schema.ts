import z from "zod";

export const seriesSchema = z.object({
  title: z
    .string({ error: "El título es invalido" })
    .nonempty({ error: "El titulo es obligatorio" })
    .trim(),
  synopsis: z
    .string({ error: "La sinopsis es invalida" })
    .nonempty({ error: "La sinopsis es obligatoria" })
    .trim(),
  releaseYear: z.coerce
    .number({ error: "El año de lanzamiento debe ser un numero" })
    .nonnegative({ error: "El año de lanzamiento no puede ser negativo" })
    .min(1900),
});
