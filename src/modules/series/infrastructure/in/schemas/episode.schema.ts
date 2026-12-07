import z from "zod";

export const episodeSchema = z.object({
  number: z.coerce
    .number({ error: "El número de episodio debe ser un numero" })
    .int()
    .min(1, { error: "El número de episodio debe ser mayor a 0" }),
  title: z
    .string({ error: "El título es invalido" })
    .nonempty({ error: "El titulo es obligatorio" })
    .trim(),
  synopsis: z
    .string({ error: "La sinopsis es invalida" })
    .nonempty({ error: "La sinopsis es obligatoria" })
    .trim(),
});

export const idParamSchema = z.uuid({ error: "El id es invalido" });
