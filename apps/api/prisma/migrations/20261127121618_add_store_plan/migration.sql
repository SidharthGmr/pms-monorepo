-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('FREE', 'PLUS', 'PRO');

-- AlterTable
ALTER TABLE "store" ADD COLUMN     "plan" "PlanType" NOT NULL DEFAULT 'FREE',
ADD COLUMN     "planExpiresAt" TIMESTAMP(3);

-- Grandfather every store that existed before plans: PRO with no expiry (null = never expires),
-- so no live tenant is locked out the moment enforcement deploys.
UPDATE "store" SET "plan" = 'PRO';
