/*
  Warnings:

  - The `paymentStatus` column on the `Transactions` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "paymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'FAILED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Transactions" ADD COLUMN     "expiredAt" TIMESTAMP(3),
ADD COLUMN     "paidAt" TIMESTAMP(3),
DROP COLUMN "paymentStatus",
ADD COLUMN     "paymentStatus" "paymentStatus" NOT NULL DEFAULT 'PENDING';
