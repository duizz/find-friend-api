/*
  Warnings:

  - You are about to drop the column `adoption` on the `pets` table. All the data in the column will be lost.
  - Added the required column `available` to the `pets` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."pets" DROP COLUMN "adoption",
ADD COLUMN     "available" BOOLEAN NOT NULL;
