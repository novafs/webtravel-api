/*
  Warnings:

  - You are about to drop the column `deleteAt` on the `Regions` table. All the data in the column will be lost.
  - You are about to drop the column `deletedAt` on the `TicketCategories` table. All the data in the column will be lost.
  - Added the required column `ticketCategoryId` to the `Transactions` table without a default value. This is not possible if the table is not empty.
  - Made the column `phone` on table `Users` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Categories" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Locations" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Regions" DROP COLUMN "deleteAt",
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Reviews" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Roles" ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "TicketCategories" DROP COLUMN "deletedAt",
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Tickets" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Transactions" ADD COLUMN     "ticketCategoryId" INTEGER NOT NULL,
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "updatedAt" TIMESTAMP(3),
ALTER COLUMN "phone" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Transactions" ADD CONSTRAINT "Transactions_ticketCategoryId_fkey" FOREIGN KEY ("ticketCategoryId") REFERENCES "TicketCategories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
