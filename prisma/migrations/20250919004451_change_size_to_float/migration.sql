/*
  Warnings:

  - You are about to alter the column `size` on the `pets` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.

*/
-- AlterTable
ALTER TABLE "public"."pets" ALTER COLUMN "size" SET DATA TYPE DOUBLE PRECISION;
