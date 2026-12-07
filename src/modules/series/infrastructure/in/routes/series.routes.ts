import { Router } from "express";
import { uploadImage } from "../middlewares/image.middleware.js";
import type { CreateSeries } from "../../../domain/use-cases/CreateSerie.js";
import { seriesSchema } from "../schemas/series.schema.js";
import z from "zod";
import type { GetSeries } from "../../../domain/use-cases/GetSeries.js";
import { paginationSchema } from "../schemas/pagination.schema.js";

export function createSeriesRoute(
  createSerie: CreateSeries,
  getSeries: GetSeries,
): Router {
  const seriesRouter = Router();

  seriesRouter.post(
    "/create",
    uploadImage.single("image"),
    async (req, res) => {
      const parsed = seriesSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          error: "Datos inválidos",
          details: z.flattenError(parsed.error).fieldErrors,
        });
      }

      await createSerie.execute(
        parsed.data,
        req.file?.buffer,
        req.file?.mimetype,
      );
      return res.status(201).json({ message: "created" });
    },
  );

  seriesRouter.get("/series", async (req, res) => {
    const parsed = paginationSchema.safeParse(req.query);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        details: z.flattenError(parsed.error).fieldErrors,
      });
    }

    const { items, total } = await getSeries.execute({
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    });

    res.status(200).json({
      series: items,
      pagination: {
        total,
        limit: parsed.data.limit,
        offset: parsed.data.offset,
      },
    });
  });

  return seriesRouter;
}
