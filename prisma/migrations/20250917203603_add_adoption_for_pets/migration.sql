/*
  Warnings:

  - Added the required column `adoption` to the `pets` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."pets" ADD COLUMN     "adoption" BOOLEAN NOT NULL;
