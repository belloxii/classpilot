CREATE TYPE "RegistrationStatus" AS ENUM ('PENDING_PAYMENT', 'CONFIRMED', 'CANCELLED', 'REFUNDED');
CREATE TYPE "PaymentStatus" AS ENUM ('INITIATED', 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED');
CREATE TYPE "CouponDiscountType" AS ENUM ('PERCENTAGE', 'FIXED');

CREATE TABLE "PriceTier" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "eventId" TEXT NOT NULL,
  "name" TEXT NOT NULL, "description" TEXT, "amountKobo" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'NGN', "capacity" INTEGER, "isActive" BOOLEAN NOT NULL DEFAULT true,
  "sortOrder" INTEGER NOT NULL DEFAULT 0, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "PriceTier_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Coupon" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "eventId" TEXT NOT NULL, "code" TEXT NOT NULL,
  "discountType" "CouponDiscountType" NOT NULL, "discountValue" INTEGER NOT NULL,
  "maxRedemptions" INTEGER, "redeemedCount" INTEGER NOT NULL DEFAULT 0, "reservedCount" INTEGER NOT NULL DEFAULT 0, "startsAt" TIMESTAMP(3),
  "expiresAt" TIMESTAMP(3), "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Coupon_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Registration" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "eventId" TEXT NOT NULL, "priceTierId" TEXT,
  "couponId" TEXT, "fullName" TEXT NOT NULL, "email" TEXT NOT NULL, "phone" TEXT,
  "status" "RegistrationStatus" NOT NULL DEFAULT 'PENDING_PAYMENT', "amountKobo" INTEGER NOT NULL,
  "discountKobo" INTEGER NOT NULL DEFAULT 0, "totalKobo" INTEGER NOT NULL, "currency" TEXT NOT NULL DEFAULT 'NGN',
  "couponCode" TEXT, "couponReserved" BOOLEAN NOT NULL DEFAULT false, "expiresAt" TIMESTAMP(3), "confirmedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Payment" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "eventId" TEXT NOT NULL, "registrationId" TEXT NOT NULL,
  "reference" TEXT NOT NULL, "provider" TEXT NOT NULL DEFAULT 'paystack', "providerId" TEXT,
  "status" "PaymentStatus" NOT NULL DEFAULT 'INITIATED', "amountKobo" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'NGN', "authorizationUrl" TEXT, "paidAt" TIMESTAMP(3),
  "rawResponse" JSONB, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "PaymentWebhookEvent" (
  "id" TEXT NOT NULL, "reference" TEXT NOT NULL, "event" TEXT NOT NULL,
  "processedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PaymentWebhookEvent_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Coupon_organizationId_eventId_code_key" ON "Coupon"("organizationId","eventId","code");
CREATE INDEX "PriceTier_organizationId_eventId_isActive_idx" ON "PriceTier"("organizationId","eventId","isActive");
CREATE INDEX "Coupon_organizationId_eventId_isActive_idx" ON "Coupon"("organizationId","eventId","isActive");
CREATE UNIQUE INDEX "Registration_eventId_email_key" ON "Registration"("eventId","email");
CREATE INDEX "Registration_organizationId_eventId_status_createdAt_idx" ON "Registration"("organizationId","eventId","status","createdAt");
CREATE INDEX "Registration_expiresAt_status_idx" ON "Registration"("expiresAt","status");
CREATE UNIQUE INDEX "Payment_reference_key" ON "Payment"("reference");
CREATE INDEX "Payment_organizationId_eventId_status_createdAt_idx" ON "Payment"("organizationId","eventId","status","createdAt");
CREATE INDEX "Payment_registrationId_createdAt_idx" ON "Payment"("registrationId","createdAt");
CREATE UNIQUE INDEX "PaymentWebhookEvent_reference_key" ON "PaymentWebhookEvent"("reference");
CREATE INDEX "PaymentWebhookEvent_createdAt_idx" ON "PaymentWebhookEvent"("createdAt");

ALTER TABLE "PriceTier" ADD CONSTRAINT "PriceTier_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PriceTier" ADD CONSTRAINT "PriceTier_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Coupon" ADD CONSTRAINT "Coupon_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Coupon" ADD CONSTRAINT "Coupon_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_priceTierId_fkey" FOREIGN KEY ("priceTierId") REFERENCES "PriceTier"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_couponId_fkey" FOREIGN KEY ("couponId") REFERENCES "Coupon"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
