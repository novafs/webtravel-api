/*
  Warnings:

  - The primary key for the `Tickets` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `locationId` on the `Transactions` table. All the data in the column will be lost.
  - You are about to drop the column `ppn` on the `Transactions` table. All the data in the column will be lost.
  - You are about to drop the column `pricePerPack` on the `Transactions` table. All the data in the column will be lost.
  - You are about to drop the column `qty` on the `Transactions` table. All the data in the column will be lost.
  - You are about to drop the `RolePermissions` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `averageRate` to the `Reviews` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quantity` to the `Transactions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tax` to the `Transactions` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "RolePermissions" DROP CONSTRAINT "RolePermissions_permissionId_fkey";

-- DropForeignKey
ALTER TABLE "RolePermissions" DROP CONSTRAINT "RolePermissions_roleId_fkey";

-- DropForeignKey
ALTER TABLE "Transactions" DROP CONSTRAINT "Transactions_locationId_fkey";

-- AlterTable
ALTER TABLE "Reviews" ADD COLUMN     "averageRate" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "TicketCategories" ADD COLUMN     "description" TEXT;

-- AlterTable
ALTER TABLE "Tickets" DROP CONSTRAINT "Tickets_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Tickets_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Tickets_id_seq";

-- AlterTable
ALTER TABLE "Transactions" DROP COLUMN "locationId",
DROP COLUMN "ppn",
DROP COLUMN "pricePerPack",
DROP COLUMN "qty",
ADD COLUMN     "quantity" INTEGER NOT NULL,
ADD COLUMN     "tax" DOUBLE PRECISION NOT NULL;

-- DropTable
DROP TABLE "RolePermissions";

-- CreateTable
CREATE TABLE "_PermissionsToRoles" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PermissionsToRoles_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_PermissionsToRoles_B_index" ON "_PermissionsToRoles"("B");

-- AddForeignKey
ALTER TABLE "_PermissionsToRoles" ADD CONSTRAINT "_PermissionsToRoles_A_fkey" FOREIGN KEY ("A") REFERENCES "Permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PermissionsToRoles" ADD CONSTRAINT "_PermissionsToRoles_B_fkey" FOREIGN KEY ("B") REFERENCES "Roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
