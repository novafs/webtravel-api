/*
  Warnings:

  - A unique constraint covering the columns `[locationId,name]` on the table `TicketCategories` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[code]` on the table `Transactions` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phone]` on the table `Users` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "TicketCategories_name_key";

-- AlterTable
ALTER TABLE "Transactions" ALTER COLUMN "externalId" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "TicketCategories_locationId_name_key" ON "TicketCategories"("locationId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Transactions_code_key" ON "Transactions"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Users_phone_key" ON "Users"("phone");
