/*
  Warnings:

  - You are about to drop the column `averageRate` on the `Reviews` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Reviews" DROP COLUMN "averageRate",
ALTER COLUMN "cleanlinessRate" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "accuracyRate" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "checkInRate" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "communicationRate" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "locationRate" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "economyRate" SET DATA TYPE DOUBLE PRECISION;
