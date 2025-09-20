/*
  Warnings:

  - You are about to alter the column `size` on the `pets` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(65,30)`.

*/
-- CreateEnum
CREATE TYPE "public"."roles" AS ENUM ('USER', 'ADMIN');

-- AlterTable
ALTER TABLE "public"."orgs" ADD COLUMN     "roles" "public"."roles" NOT NULL DEFAULT 'USER';

-- AlterTable
ALTER TABLE "public"."pets" ALTER COLUMN "size" SET DATA TYPE DECIMAL(65,30);
