-- CreateEnum
CREATE TYPE "EpisodeStatus" AS ENUM ('PENDING', 'READY');

-- CreateTable
CREATE TABLE "episodes" (
    "id" UUID NOT NULL,
    "serie_id" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "synopsis" TEXT NOT NULL,
    "video_key" TEXT NOT NULL,
    "status" "EpisodeStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "episodes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "episodes_serie_id_number_key" ON "episodes"("serie_id", "number");

-- AddForeignKey
ALTER TABLE "episodes" ADD CONSTRAINT "episodes_serie_id_fkey" FOREIGN KEY ("serie_id") REFERENCES "Serie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

