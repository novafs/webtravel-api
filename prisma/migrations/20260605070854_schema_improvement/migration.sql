/*
  Warnings:

  - You are about to drop the column `reviewId` on the `Transactions` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[title]` on the table `Locations` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Transactions" DROP COLUMN "reviewId";

-- CreateIndex
CREATE UNIQUE INDEX "Locations_title_key" ON "Locations"("title");
