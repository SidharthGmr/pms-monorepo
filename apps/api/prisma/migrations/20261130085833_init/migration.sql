-- CreateEnum
CREATE TYPE "EstimateStatus" AS ENUM ('DRAFT', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'CONVERTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'USER', 'STAFF');

-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('FREE', 'PLUS', 'PRO');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'PARTIAL', 'PAID', 'OVERDUE', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('CASH', 'CARD', 'UPI', 'BANK_TRANSFER', 'ONLINE', 'PAY_LATER');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('Published', 'Draft', 'Trash');

-- CreateEnum
CREATE TYPE "ContactMessageStatus" AS ENUM ('NEW', 'READ', 'RESOLVED');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED');

-- CreateEnum
CREATE TYPE "PurchaseStatus" AS ENUM ('PENDING', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('USER_REGISTERED', 'ORDER_PLACED', 'ORDER_STATUS_CHANGED', 'LOW_STOCK');

-- CreateEnum
CREATE TYPE "ReturnType" AS ENUM ('REFUND', 'EXCHANGE');

-- CreateEnum
CREATE TYPE "ReturnStatus" AS ENUM ('REQUESTED', 'APPROVED', 'RECEIVED', 'COMPLETED', 'REJECTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ReturnItemCondition" AS ENUM ('SELLABLE', 'DAMAGED');

-- CreateEnum
CREATE TYPE "TaxCategory" AS ENUM ('TAXABLE', 'EXEMPT', 'ZERO_RATED', 'NON_GST');

-- CreateEnum
CREATE TYPE "TaxType" AS ENUM ('WithTax', 'WithoutTax');

-- CreateEnum
CREATE TYPE "DiscountType" AS ENUM ('PERCENTAGE', 'FLAT');

-- CreateEnum
CREATE TYPE "AccountCategory" AS ENUM ('ASSET', 'LIABILITY', 'EQUITY', 'INCOME', 'EXPENSE');

-- CreateEnum
CREATE TYPE "AccountSubType" AS ENUM ('CASH', 'BANK', 'RECEIVABLE', 'PAYABLE', 'TAX_INPUT', 'TAX_OUTPUT', 'INVENTORY', 'OTHER');

-- CreateEnum
CREATE TYPE "VoucherType" AS ENUM ('OPENING', 'JOURNAL', 'SALES', 'SALES_RETURN', 'PURCHASE', 'PURCHASE_RETURN', 'RECEIPT', 'PAYMENT', 'CONTRA', 'EXPENSE');

-- CreateEnum
CREATE TYPE "JournalStatus" AS ENUM ('POSTED', 'REVERSED');

-- CreateEnum
CREATE TYPE "PartyType" AS ENUM ('CUSTOMER', 'SUPPLIER', 'STAFF', 'OTHER');

-- CreateEnum
CREATE TYPE "PaymentDirection" AS ENUM ('IN', 'OUT');

-- CreateEnum
CREATE TYPE "AllocationTargetType" AS ENUM ('ORDER', 'PURCHASE', 'EXPENSE');

-- CreateEnum
CREATE TYPE "ExpenseStatus" AS ENUM ('DRAFT', 'APPROVED', 'PAID', 'CANCELLED');

-- CreateEnum
CREATE TYPE "RecurrenceInterval" AS ENUM ('WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "isRegisteredByShop" BOOLEAN NOT NULL DEFAULT false,
    "isEmailVerified" BOOLEAN NOT NULL DEFAULT false,
    "emailVerificationToken" TEXT,
    "emailVerificationExpires" TIMESTAMP(3),
    "isPhoneVerified" BOOLEAN NOT NULL DEFAULT false,
    "loginAttempts" INTEGER NOT NULL DEFAULT 0,
    "lastLoginAt" TIMESTAMP(3),
    "lastLoginIP" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "status" "Status" NOT NULL DEFAULT 'Published',
    "token" TEXT,
    "tokenUpdated" BOOLEAN NOT NULL DEFAULT false,
    "refreshToken" TEXT,
    "storeCode" TEXT,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserProfile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3),
    "address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "country" TEXT,
    "pincode" TEXT,
    "bio" TEXT,
    "gstin" TEXT,
    "profileImageUrl" TEXT,
    "metadata" JSONB,

    CONSTRAINT "UserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserSession" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "accessTokenHash" VARCHAR(255) NOT NULL,
    "refreshTokenHash" VARCHAR(255),
    "ipAddress" VARCHAR(64),
    "userAgent" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "store" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT,
    "email" TEXT NOT NULL,
    "siteName" TEXT,
    "storeLogo" TEXT,
    "gstin" TEXT,
    "stateCode" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "returnWindowDays" INTEGER NOT NULL DEFAULT 3,
    "plan" "PlanType" NOT NULL DEFAULT 'FREE',
    "planExpiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "status" "Status" NOT NULL DEFAULT 'Published',

    CONSTRAINT "store_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "category" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "parentId" INTEGER,
    "status" "Status" NOT NULL DEFAULT 'Draft',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedById" TEXT,
    "metadata" JSONB,

    CONSTRAINT "category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "parentId" INTEGER,
    "categoryId" INTEGER NOT NULL,
    "brandNameId" INTEGER,
    "taxId" UUID,
    "hsnCode" TEXT,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "shortDescription" TEXT,
    "seoTitle" VARCHAR(255),
    "seoDescription" TEXT,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "status" "Status" NOT NULL DEFAULT 'Draft',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedById" TEXT,
    "metadata" JSONB,

    CONSTRAINT "product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductVariant" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "productId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "barcode" TEXT,
    "attributes" JSONB NOT NULL,
    "description" TEXT NOT NULL,
    "seoTitle" VARCHAR(255),
    "seoDescription" TEXT,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "isOffer" BOOLEAN NOT NULL DEFAULT false,
    "lowStockThreshold" INTEGER NOT NULL DEFAULT 5,
    "status" "Status" NOT NULL DEFAULT 'Draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedById" TEXT,
    "metadata" JSONB,

    CONSTRAINT "ProductVariant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PriceHistory" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER NOT NULL,
    "sellingPrice" DECIMAL(12,2) NOT NULL,
    "wholesalePrice" DECIMAL(12,2),
    "costPrice" DECIMAL(12,2),
    "compareAtPrice" DECIMAL(12,2),
    "taxId" UUID,
    "purchaseTaxType" "TaxType",
    "wholesaleTaxType" "TaxType",
    "saleTaxType" "TaxType",
    "discountType" "DiscountType",
    "discountValue" DECIMAL(12,2),
    "effectiveFrom" TIMESTAMP(3) NOT NULL,
    "effectiveTo" TIMESTAMP(3),
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "isOffer" BOOLEAN NOT NULL DEFAULT false,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedById" TEXT,

    CONSTRAINT "PriceHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "taxes" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "rate" DECIMAL(5,2) NOT NULL,
    "category" "TaxCategory" NOT NULL DEFAULT 'TAXABLE',
    "description" VARCHAR(255),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "effectiveFrom" TIMESTAMP(3),
    "effectiveTo" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "taxes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stockHistory" (
    "id" SERIAL NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER,
    "storeCode" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedById" TEXT,

    CONSTRAINT "stockHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase" (
    "id" SERIAL NOT NULL,
    "invoiceNumber" TEXT,
    "invoiceUrl" TEXT,
    "supplierId" TEXT,
    "supplierName" TEXT,
    "totalAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "notes" TEXT,
    "storeCode" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "PurchaseStatus" NOT NULL DEFAULT 'COMPLETED',
    "purchaseDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "purchase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchaseItem" (
    "id" SERIAL NOT NULL,
    "purchaseId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "costPrice" DECIMAL(12,2) NOT NULL,
    "totalPrice" DECIMAL(14,2) NOT NULL,

    CONSTRAINT "purchaseItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MasterAttribute" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "categoryId" INTEGER,
    "brandNameId" INTEGER,
    "storeCode" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'Published',
    "displayOrder" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "MasterAttribute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MasterEntry" (
    "id" SERIAL NOT NULL,
    "attributeId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "colorHex" TEXT,
    "metadata" JSONB,
    "storeCode" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'Published',
    "displayOrder" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "MasterEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "brandName" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "storeCode" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'Draft',
    "displayOrder" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "brandName_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "supplier" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "gstin" TEXT,
    "stateCode" TEXT,
    "storeCode" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'Published',
    "displayOrder" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "supplier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staff" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "storeCode" TEXT NOT NULL,
    "position" TEXT,
    "department" TEXT,
    "hireDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "salary" DOUBLE PRECISION,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order" (
    "id" SERIAL NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "orderDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "discount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "tax" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "shippingCost" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "isInterState" BOOLEAN NOT NULL DEFAULT false,
    "grandTotal" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
    "notes" TEXT,
    "publicToken" TEXT,
    "deliveredAt" TIMESTAMP(3),
    "createdById" TEXT,
    "createdByName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "storeCode" TEXT NOT NULL,

    CONSTRAINT "order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orderItem" (
    "id" SERIAL NOT NULL,
    "orderId" INTEGER NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER NOT NULL,
    "storeCode" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" DOUBLE PRECISION NOT NULL,
    "totalPrice" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orderItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment" (
    "id" SERIAL NOT NULL,
    "orderId" INTEGER,
    "amount" DOUBLE PRECISION NOT NULL,
    "method" "PaymentMethod" NOT NULL,
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "transactionId" TEXT,
    "paymentDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "remarks" TEXT,
    "storeCode" TEXT NOT NULL,
    "direction" "PaymentDirection" NOT NULL DEFAULT 'IN',
    "voucherNumber" TEXT,
    "partyType" "PartyType",
    "partyId" TEXT,
    "ledgerAccountId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "estimate" (
    "id" SERIAL NOT NULL,
    "estimateNumber" TEXT NOT NULL,
    "storeCode" TEXT NOT NULL,
    "customerId" TEXT,
    "customerName" TEXT NOT NULL,
    "customerPhone" TEXT,
    "customerEmail" TEXT,
    "billingAddress" TEXT,
    "shippingAddress" TEXT,
    "estimateDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "validUntil" TIMESTAMP(3),
    "referenceNumber" TEXT,
    "notes" TEXT,
    "terms" TEXT,
    "status" "EstimateStatus" NOT NULL DEFAULT 'DRAFT',
    "subtotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "itemDiscountTotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "additionalDiscountType" "DiscountType",
    "additionalDiscountValue" DECIMAL(12,2),
    "additionalDiscount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxableAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "cgstAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "sgstAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "igstAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "shippingCharges" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "adjustment" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "grandTotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "isInterState" BOOLEAN NOT NULL DEFAULT false,
    "convertedOrderId" INTEGER,
    "convertedAt" TIMESTAMP(3),
    "publicToken" TEXT,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "estimate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "estimateItem" (
    "id" SERIAL NOT NULL,
    "estimateId" INTEGER NOT NULL,
    "storeCode" TEXT NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER NOT NULL,
    "productName" TEXT NOT NULL,
    "variantName" TEXT,
    "sku" TEXT,
    "quantity" INTEGER NOT NULL,
    "unitPrice" DECIMAL(12,2) NOT NULL,
    "discountType" "DiscountType",
    "discountValue" DECIMAL(12,2),
    "discountAmount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "taxId" UUID,
    "taxName" TEXT,
    "taxRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "taxType" "TaxType",
    "taxableAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "lineTotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "estimateItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "estimateStatusHistory" (
    "id" SERIAL NOT NULL,
    "estimateId" INTEGER NOT NULL,
    "fromStatus" "EstimateStatus",
    "toStatus" "EstimateStatus" NOT NULL,
    "note" TEXT,
    "changedById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "estimateStatusHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" "ContactMessageStatus" NOT NULL DEFAULT 'NEW',
    "storeCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subscriber" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "storeCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "unsubscribedAt" TIMESTAMP(3),

    CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "recipientId" TEXT NOT NULL,
    "type" "NotificationType" NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "message" TEXT NOT NULL,
    "link" TEXT,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "readAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orderReturn" (
    "id" SERIAL NOT NULL,
    "returnNumber" TEXT NOT NULL,
    "orderId" INTEGER NOT NULL,
    "storeCode" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "type" "ReturnType" NOT NULL,
    "status" "ReturnStatus" NOT NULL DEFAULT 'REQUESTED',
    "reason" TEXT NOT NULL,
    "notes" TEXT,
    "refundAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "refundMethod" "PaymentMethod",
    "refundTransactionId" TEXT,
    "exchangeOrderId" INTEGER,
    "requestedById" TEXT NOT NULL,
    "processedById" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orderReturn_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orderReturnItem" (
    "id" SERIAL NOT NULL,
    "returnId" INTEGER NOT NULL,
    "orderItemId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "variantId" INTEGER NOT NULL,
    "storeCode" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" DOUBLE PRECISION NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "condition" "ReturnItemCondition" NOT NULL DEFAULT 'SELLABLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orderReturnItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Setting" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Setting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "EmailTemplate" (
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "html" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ledgerAccount" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "AccountCategory" NOT NULL,
    "subType" "AccountSubType" NOT NULL DEFAULT 'OTHER',
    "parentId" INTEGER,
    "description" TEXT,
    "isSystem" BOOLEAN NOT NULL DEFAULT false,
    "systemKey" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "status" "Status" NOT NULL DEFAULT 'Published',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT,
    "updatedById" TEXT,

    CONSTRAINT "ledgerAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "financialYear" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "isClosed" BOOLEAN NOT NULL DEFAULT false,
    "closedAt" TIMESTAMP(3),
    "closedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "financialYear_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "journalEntry" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "voucherNumber" TEXT NOT NULL,
    "voucherType" "VoucherType" NOT NULL DEFAULT 'JOURNAL',
    "entryDate" TIMESTAMP(3) NOT NULL,
    "narration" TEXT,
    "referenceNumber" TEXT,
    "sourceType" TEXT,
    "sourceId" INTEGER,
    "financialYearId" INTEGER,
    "status" "JournalStatus" NOT NULL DEFAULT 'POSTED',
    "reversesEntryId" INTEGER,
    "reversedAt" TIMESTAMP(3),
    "totalDebit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "totalCredit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "isOpening" BOOLEAN NOT NULL DEFAULT false,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "journalEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "journalLine" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "journalEntryId" INTEGER NOT NULL,
    "ledgerAccountId" INTEGER NOT NULL,
    "debit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "credit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "narration" TEXT,
    "partyType" "PartyType",
    "partyId" TEXT,
    "lineOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "journalLine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "paymentAllocation" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "paymentId" INTEGER NOT NULL,
    "targetType" "AllocationTargetType" NOT NULL,
    "targetId" INTEGER NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" TEXT NOT NULL,

    CONSTRAINT "paymentAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accountingAuditLog" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" INTEGER,
    "summary" TEXT NOT NULL,
    "detail" JSONB,
    "performedById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "accountingAuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "expense" (
    "id" SERIAL NOT NULL,
    "storeCode" TEXT NOT NULL,
    "expenseNumber" TEXT NOT NULL,
    "expenseDate" TIMESTAMP(3) NOT NULL,
    "expenseAccountId" INTEGER NOT NULL,
    "paidFromAccountId" INTEGER,
    "supplierId" INTEGER,
    "partyType" "PartyType",
    "partyId" TEXT,
    "referenceNumber" TEXT,
    "notes" TEXT,
    "status" "ExpenseStatus" NOT NULL DEFAULT 'DRAFT',
    "amount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxId" UUID,
    "taxName" TEXT,
    "taxRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "taxType" "TaxType",
    "taxableAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "totalAmount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "isInterState" BOOLEAN NOT NULL DEFAULT false,
    "attachments" TEXT[],
    "isTemplate" BOOLEAN NOT NULL DEFAULT false,
    "templateId" INTEGER,
    "recurrenceInterval" "RecurrenceInterval",
    "recurrenceNextDate" TIMESTAMP(3),
    "recurrenceEndDate" TIMESTAMP(3),
    "approvedById" TEXT,
    "approvedAt" TIMESTAMP(3),
    "paidAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "expense_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_BrandNameToCategory" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "users_userId_key" ON "users"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_emailVerificationToken_key" ON "users"("emailVerificationToken");

-- CreateIndex
CREATE INDEX "users_phone_idx" ON "users"("phone");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "users_storeCode_role_idx" ON "users"("storeCode", "role");

-- CreateIndex
CREATE UNIQUE INDEX "UserProfile_userId_key" ON "UserProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "UserProfile_userName_key" ON "UserProfile"("userName");

-- CreateIndex
CREATE INDEX "UserProfile_userId_idx" ON "UserProfile"("userId");

-- CreateIndex
CREATE INDEX "UserProfile_city_state_idx" ON "UserProfile"("city", "state");

-- CreateIndex
CREATE UNIQUE INDEX "UserSession_accessTokenHash_key" ON "UserSession"("accessTokenHash");

-- CreateIndex
CREATE UNIQUE INDEX "UserSession_refreshTokenHash_key" ON "UserSession"("refreshTokenHash");

-- CreateIndex
CREATE INDEX "UserSession_userId_expiresAt_idx" ON "UserSession"("userId", "expiresAt");

-- CreateIndex
CREATE INDEX "UserSession_revokedAt_idx" ON "UserSession"("revokedAt");

-- CreateIndex
CREATE UNIQUE INDEX "store_name_key" ON "store"("name");

-- CreateIndex
CREATE UNIQUE INDEX "store_code_key" ON "store"("code");

-- CreateIndex
CREATE INDEX "category_storeCode_parentId_idx" ON "category"("storeCode", "parentId");

-- CreateIndex
CREATE INDEX "category_storeCode_status_idx" ON "category"("storeCode", "status");

-- CreateIndex
CREATE INDEX "category_storeCode_displayOrder_idx" ON "category"("storeCode", "displayOrder");

-- CreateIndex
CREATE INDEX "category_storeCode_deletedAt_idx" ON "category"("storeCode", "deletedAt");

-- CreateIndex
CREATE UNIQUE INDEX "category_storeCode_id_key" ON "category"("storeCode", "id");

-- CreateIndex
CREATE INDEX "product_storeCode_status_idx" ON "product"("storeCode", "status");

-- CreateIndex
CREATE INDEX "product_storeCode_categoryId_idx" ON "product"("storeCode", "categoryId");

-- CreateIndex
CREATE INDEX "product_storeCode_brandNameId_idx" ON "product"("storeCode", "brandNameId");

-- CreateIndex
CREATE INDEX "product_storeCode_isFeatured_idx" ON "product"("storeCode", "isFeatured");

-- CreateIndex
CREATE INDEX "product_storeCode_deletedAt_idx" ON "product"("storeCode", "deletedAt");

-- CreateIndex
CREATE UNIQUE INDEX "product_storeCode_id_key" ON "product"("storeCode", "id");

-- CreateIndex
CREATE UNIQUE INDEX "product_storeCode_slug_key" ON "product"("storeCode", "slug");

-- CreateIndex
CREATE INDEX "ProductVariant_storeCode_productId_idx" ON "ProductVariant"("storeCode", "productId");

-- CreateIndex
CREATE INDEX "ProductVariant_storeCode_productId_isActive_idx" ON "ProductVariant"("storeCode", "productId", "isActive");

-- CreateIndex
CREATE INDEX "ProductVariant_storeCode_deletedAt_idx" ON "ProductVariant"("storeCode", "deletedAt");

-- CreateIndex
CREATE INDEX "ProductVariant_storeCode_slug_idx" ON "ProductVariant"("storeCode", "slug");

-- CreateIndex
CREATE INDEX "ProductVariant_storeCode_createdAt_idx" ON "ProductVariant"("storeCode", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "ProductVariant_storeCode_id_key" ON "ProductVariant"("storeCode", "id");

-- CreateIndex
CREATE UNIQUE INDEX "ProductVariant_storeCode_sku_key" ON "ProductVariant"("storeCode", "sku");

-- CreateIndex
CREATE UNIQUE INDEX "ProductVariant_storeCode_barcode_key" ON "ProductVariant"("storeCode", "barcode");

-- CreateIndex
CREATE INDEX "PriceHistory_storeCode_variantId_isCurrent_idx" ON "PriceHistory"("storeCode", "variantId", "isCurrent");

-- CreateIndex
CREATE INDEX "PriceHistory_variantId_effectiveFrom_id_idx" ON "PriceHistory"("variantId", "effectiveFrom" DESC, "id");

-- CreateIndex
CREATE UNIQUE INDEX "PriceHistory_storeCode_variantId_effectiveFrom_key" ON "PriceHistory"("storeCode", "variantId", "effectiveFrom");

-- CreateIndex
CREATE UNIQUE INDEX "taxes_code_key" ON "taxes"("code");

-- CreateIndex
CREATE INDEX "taxes_category_isActive_idx" ON "taxes"("category", "isActive");

-- CreateIndex
CREATE INDEX "taxes_deletedAt_idx" ON "taxes"("deletedAt");

-- CreateIndex
CREATE INDEX "stockHistory_productId_idx" ON "stockHistory"("productId");

-- CreateIndex
CREATE INDEX "stockHistory_variantId_quantity_idx" ON "stockHistory"("variantId", "quantity");

-- CreateIndex
CREATE INDEX "stockHistory_storeCode_idx" ON "stockHistory"("storeCode");

-- CreateIndex
CREATE INDEX "stockHistory_createdById_idx" ON "stockHistory"("createdById");

-- CreateIndex
CREATE INDEX "purchase_storeCode_purchaseDate_idx" ON "purchase"("storeCode", "purchaseDate");

-- CreateIndex
CREATE INDEX "purchase_userId_idx" ON "purchase"("userId");

-- CreateIndex
CREATE INDEX "purchaseItem_purchaseId_idx" ON "purchaseItem"("purchaseId");

-- CreateIndex
CREATE INDEX "purchaseItem_productId_idx" ON "purchaseItem"("productId");

-- CreateIndex
CREATE INDEX "purchaseItem_variantId_idx" ON "purchaseItem"("variantId");

-- CreateIndex
CREATE INDEX "MasterAttribute_storeCode_idx" ON "MasterAttribute"("storeCode");

-- CreateIndex
CREATE INDEX "MasterAttribute_storeCode_categoryId_idx" ON "MasterAttribute"("storeCode", "categoryId");

-- CreateIndex
CREATE INDEX "MasterAttribute_storeCode_brandNameId_idx" ON "MasterAttribute"("storeCode", "brandNameId");

-- CreateIndex
CREATE UNIQUE INDEX "MasterAttribute_code_storeCode_key" ON "MasterAttribute"("code", "storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "MasterAttribute_name_storeCode_key" ON "MasterAttribute"("name", "storeCode");

-- CreateIndex
CREATE INDEX "MasterEntry_attributeId_idx" ON "MasterEntry"("attributeId");

-- CreateIndex
CREATE INDEX "MasterEntry_storeCode_idx" ON "MasterEntry"("storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "MasterEntry_attributeId_value_key" ON "MasterEntry"("attributeId", "value");

-- CreateIndex
CREATE INDEX "brandName_storeCode_idx" ON "brandName"("storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "brandName_storeCode_id_key" ON "brandName"("storeCode", "id");

-- CreateIndex
CREATE INDEX "supplier_storeCode_idx" ON "supplier"("storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "supplier_name_storeCode_key" ON "supplier"("name", "storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "staff_userId_key" ON "staff"("userId");

-- CreateIndex
CREATE INDEX "staff_userId_idx" ON "staff"("userId");

-- CreateIndex
CREATE INDEX "staff_storeCode_idx" ON "staff"("storeCode");

-- CreateIndex
CREATE INDEX "staff_isActive_idx" ON "staff"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "order_orderNumber_key" ON "order"("orderNumber");

-- CreateIndex
CREATE UNIQUE INDEX "order_publicToken_key" ON "order"("publicToken");

-- CreateIndex
CREATE INDEX "order_customerId_idx" ON "order"("customerId");

-- CreateIndex
CREATE INDEX "order_status_idx" ON "order"("status");

-- CreateIndex
CREATE INDEX "order_storeCode_createdAt_idx" ON "order"("storeCode", "createdAt");

-- CreateIndex
CREATE INDEX "order_storeCode_orderDate_idx" ON "order"("storeCode", "orderDate");

-- CreateIndex
CREATE INDEX "orderItem_orderId_idx" ON "orderItem"("orderId");

-- CreateIndex
CREATE INDEX "orderItem_productId_idx" ON "orderItem"("productId");

-- CreateIndex
CREATE INDEX "orderItem_variantId_idx" ON "orderItem"("variantId");

-- CreateIndex
CREATE INDEX "orderItem_storeCode_idx" ON "orderItem"("storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "payment_transactionId_key" ON "payment"("transactionId");

-- CreateIndex
CREATE INDEX "payment_orderId_idx" ON "payment"("orderId");

-- CreateIndex
CREATE INDEX "payment_transactionId_idx" ON "payment"("transactionId");

-- CreateIndex
CREATE INDEX "payment_paymentDate_idx" ON "payment"("paymentDate");

-- CreateIndex
CREATE INDEX "payment_storeCode_direction_paymentDate_idx" ON "payment"("storeCode", "direction", "paymentDate");

-- CreateIndex
CREATE INDEX "payment_storeCode_partyType_partyId_idx" ON "payment"("storeCode", "partyType", "partyId");

-- CreateIndex
CREATE INDEX "payment_storeCode_ledgerAccountId_idx" ON "payment"("storeCode", "ledgerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "payment_storeCode_voucherNumber_key" ON "payment"("storeCode", "voucherNumber");

-- CreateIndex
CREATE UNIQUE INDEX "estimate_convertedOrderId_key" ON "estimate"("convertedOrderId");

-- CreateIndex
CREATE UNIQUE INDEX "estimate_publicToken_key" ON "estimate"("publicToken");

-- CreateIndex
CREATE INDEX "estimate_storeCode_status_idx" ON "estimate"("storeCode", "status");

-- CreateIndex
CREATE INDEX "estimate_storeCode_estimateDate_idx" ON "estimate"("storeCode", "estimateDate");

-- CreateIndex
CREATE INDEX "estimate_storeCode_customerId_idx" ON "estimate"("storeCode", "customerId");

-- CreateIndex
CREATE INDEX "estimate_storeCode_deletedAt_idx" ON "estimate"("storeCode", "deletedAt");

-- CreateIndex
CREATE UNIQUE INDEX "estimate_storeCode_estimateNumber_key" ON "estimate"("storeCode", "estimateNumber");

-- CreateIndex
CREATE INDEX "estimateItem_estimateId_idx" ON "estimateItem"("estimateId");

-- CreateIndex
CREATE INDEX "estimateItem_storeCode_idx" ON "estimateItem"("storeCode");

-- CreateIndex
CREATE INDEX "estimateItem_variantId_idx" ON "estimateItem"("variantId");

-- CreateIndex
CREATE INDEX "estimateStatusHistory_estimateId_idx" ON "estimateStatusHistory"("estimateId");

-- CreateIndex
CREATE INDEX "ContactMessage_status_idx" ON "ContactMessage"("status");

-- CreateIndex
CREATE INDEX "ContactMessage_storeCode_idx" ON "ContactMessage"("storeCode");

-- CreateIndex
CREATE INDEX "ContactMessage_createdAt_idx" ON "ContactMessage"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_email_key" ON "Subscriber"("email");

-- CreateIndex
CREATE INDEX "Subscriber_createdAt_idx" ON "Subscriber"("createdAt");

-- CreateIndex
CREATE INDEX "Notification_recipientId_isRead_idx" ON "Notification"("recipientId", "isRead");

-- CreateIndex
CREATE INDEX "Notification_recipientId_createdAt_idx" ON "Notification"("recipientId", "createdAt");

-- CreateIndex
CREATE INDEX "Notification_storeCode_type_isRead_idx" ON "Notification"("storeCode", "type", "isRead");

-- CreateIndex
CREATE UNIQUE INDEX "orderReturn_returnNumber_key" ON "orderReturn"("returnNumber");

-- CreateIndex
CREATE INDEX "orderReturn_orderId_idx" ON "orderReturn"("orderId");

-- CreateIndex
CREATE INDEX "orderReturn_status_idx" ON "orderReturn"("status");

-- CreateIndex
CREATE INDEX "orderReturn_customerId_idx" ON "orderReturn"("customerId");

-- CreateIndex
CREATE INDEX "orderReturn_exchangeOrderId_idx" ON "orderReturn"("exchangeOrderId");

-- CreateIndex
CREATE INDEX "orderReturn_storeCode_createdAt_idx" ON "orderReturn"("storeCode", "createdAt");

-- CreateIndex
CREATE INDEX "orderReturn_storeCode_status_resolvedAt_idx" ON "orderReturn"("storeCode", "status", "resolvedAt");

-- CreateIndex
CREATE INDEX "orderReturnItem_returnId_idx" ON "orderReturnItem"("returnId");

-- CreateIndex
CREATE INDEX "orderReturnItem_orderItemId_idx" ON "orderReturnItem"("orderItemId");

-- CreateIndex
CREATE INDEX "orderReturnItem_variantId_idx" ON "orderReturnItem"("variantId");

-- CreateIndex
CREATE INDEX "orderReturnItem_storeCode_idx" ON "orderReturnItem"("storeCode");

-- CreateIndex
CREATE UNIQUE INDEX "EmailTemplate_key_key" ON "EmailTemplate"("key");

-- CreateIndex
CREATE INDEX "ledgerAccount_storeCode_category_idx" ON "ledgerAccount"("storeCode", "category");

-- CreateIndex
CREATE INDEX "ledgerAccount_storeCode_parentId_idx" ON "ledgerAccount"("storeCode", "parentId");

-- CreateIndex
CREATE INDEX "ledgerAccount_storeCode_isActive_idx" ON "ledgerAccount"("storeCode", "isActive");

-- CreateIndex
CREATE INDEX "ledgerAccount_storeCode_status_idx" ON "ledgerAccount"("storeCode", "status");

-- CreateIndex
CREATE UNIQUE INDEX "ledgerAccount_storeCode_id_key" ON "ledgerAccount"("storeCode", "id");

-- CreateIndex
CREATE UNIQUE INDEX "ledgerAccount_storeCode_code_key" ON "ledgerAccount"("storeCode", "code");

-- CreateIndex
CREATE UNIQUE INDEX "ledgerAccount_storeCode_systemKey_key" ON "ledgerAccount"("storeCode", "systemKey");

-- CreateIndex
CREATE INDEX "financialYear_storeCode_startDate_idx" ON "financialYear"("storeCode", "startDate");

-- CreateIndex
CREATE INDEX "financialYear_storeCode_isClosed_idx" ON "financialYear"("storeCode", "isClosed");

-- CreateIndex
CREATE UNIQUE INDEX "financialYear_storeCode_name_key" ON "financialYear"("storeCode", "name");

-- CreateIndex
CREATE UNIQUE INDEX "journalEntry_reversesEntryId_key" ON "journalEntry"("reversesEntryId");

-- CreateIndex
CREATE INDEX "journalEntry_storeCode_entryDate_idx" ON "journalEntry"("storeCode", "entryDate");

-- CreateIndex
CREATE INDEX "journalEntry_storeCode_voucherType_entryDate_idx" ON "journalEntry"("storeCode", "voucherType", "entryDate");

-- CreateIndex
CREATE INDEX "journalEntry_storeCode_status_idx" ON "journalEntry"("storeCode", "status");

-- CreateIndex
CREATE INDEX "journalEntry_storeCode_financialYearId_idx" ON "journalEntry"("storeCode", "financialYearId");

-- CreateIndex
CREATE UNIQUE INDEX "journalEntry_storeCode_voucherNumber_key" ON "journalEntry"("storeCode", "voucherNumber");

-- CreateIndex
CREATE UNIQUE INDEX "journalEntry_storeCode_sourceType_sourceId_key" ON "journalEntry"("storeCode", "sourceType", "sourceId");

-- CreateIndex
CREATE INDEX "journalLine_journalEntryId_idx" ON "journalLine"("journalEntryId");

-- CreateIndex
CREATE INDEX "journalLine_storeCode_ledgerAccountId_idx" ON "journalLine"("storeCode", "ledgerAccountId");

-- CreateIndex
CREATE INDEX "journalLine_storeCode_partyType_partyId_idx" ON "journalLine"("storeCode", "partyType", "partyId");

-- CreateIndex
CREATE INDEX "paymentAllocation_storeCode_targetType_targetId_idx" ON "paymentAllocation"("storeCode", "targetType", "targetId");

-- CreateIndex
CREATE INDEX "paymentAllocation_paymentId_idx" ON "paymentAllocation"("paymentId");

-- CreateIndex
CREATE UNIQUE INDEX "paymentAllocation_paymentId_targetType_targetId_key" ON "paymentAllocation"("paymentId", "targetType", "targetId");

-- CreateIndex
CREATE INDEX "accountingAuditLog_storeCode_createdAt_idx" ON "accountingAuditLog"("storeCode", "createdAt");

-- CreateIndex
CREATE INDEX "accountingAuditLog_storeCode_entityType_entityId_idx" ON "accountingAuditLog"("storeCode", "entityType", "entityId");

-- CreateIndex
CREATE INDEX "expense_storeCode_status_idx" ON "expense"("storeCode", "status");

-- CreateIndex
CREATE INDEX "expense_storeCode_expenseDate_idx" ON "expense"("storeCode", "expenseDate");

-- CreateIndex
CREATE INDEX "expense_storeCode_expenseAccountId_idx" ON "expense"("storeCode", "expenseAccountId");

-- CreateIndex
CREATE INDEX "expense_storeCode_paidFromAccountId_idx" ON "expense"("storeCode", "paidFromAccountId");

-- CreateIndex
CREATE INDEX "expense_storeCode_supplierId_idx" ON "expense"("storeCode", "supplierId");

-- CreateIndex
CREATE INDEX "expense_storeCode_isTemplate_idx" ON "expense"("storeCode", "isTemplate");

-- CreateIndex
CREATE INDEX "expense_storeCode_deletedAt_idx" ON "expense"("storeCode", "deletedAt");

-- CreateIndex
CREATE UNIQUE INDEX "expense_storeCode_expenseNumber_key" ON "expense"("storeCode", "expenseNumber");

-- CreateIndex
CREATE UNIQUE INDEX "_BrandNameToCategory_AB_unique" ON "_BrandNameToCategory"("A", "B");

-- CreateIndex
CREATE INDEX "_BrandNameToCategory_B_index" ON "_BrandNameToCategory"("B");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserProfile" ADD CONSTRAINT "UserProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserSession" ADD CONSTRAINT "UserSession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_storeCode_parentId_fkey" FOREIGN KEY ("storeCode", "parentId") REFERENCES "category"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_deletedById_fkey" FOREIGN KEY ("deletedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_storeCode_categoryId_fkey" FOREIGN KEY ("storeCode", "categoryId") REFERENCES "category"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_storeCode_brandNameId_fkey" FOREIGN KEY ("storeCode", "brandNameId") REFERENCES "brandName"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_taxId_fkey" FOREIGN KEY ("taxId") REFERENCES "taxes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_storeCode_parentId_fkey" FOREIGN KEY ("storeCode", "parentId") REFERENCES "product"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_deletedById_fkey" FOREIGN KEY ("deletedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_storeCode_productId_fkey" FOREIGN KEY ("storeCode", "productId") REFERENCES "product"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_deletedById_fkey" FOREIGN KEY ("deletedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_storeCode_productId_fkey" FOREIGN KEY ("storeCode", "productId") REFERENCES "product"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_taxId_fkey" FOREIGN KEY ("taxId") REFERENCES "taxes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stockHistory" ADD CONSTRAINT "stockHistory_productId_fkey" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stockHistory" ADD CONSTRAINT "stockHistory_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stockHistory" ADD CONSTRAINT "stockHistory_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stockHistory" ADD CONSTRAINT "stockHistory_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase" ADD CONSTRAINT "purchase_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase" ADD CONSTRAINT "purchase_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchaseItem" ADD CONSTRAINT "purchaseItem_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "purchase"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchaseItem" ADD CONSTRAINT "purchaseItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchaseItem" ADD CONSTRAINT "purchaseItem_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MasterAttribute" ADD CONSTRAINT "MasterAttribute_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MasterAttribute" ADD CONSTRAINT "MasterAttribute_storeCode_categoryId_fkey" FOREIGN KEY ("storeCode", "categoryId") REFERENCES "category"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MasterAttribute" ADD CONSTRAINT "MasterAttribute_storeCode_brandNameId_fkey" FOREIGN KEY ("storeCode", "brandNameId") REFERENCES "brandName"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MasterEntry" ADD CONSTRAINT "MasterEntry_attributeId_fkey" FOREIGN KEY ("attributeId") REFERENCES "MasterAttribute"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MasterEntry" ADD CONSTRAINT "MasterEntry_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "brandName" ADD CONSTRAINT "brandName_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supplier" ADD CONSTRAINT "supplier_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderItem" ADD CONSTRAINT "orderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderItem" ADD CONSTRAINT "orderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderItem" ADD CONSTRAINT "orderItem_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderItem" ADD CONSTRAINT "orderItem_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment" ADD CONSTRAINT "payment_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment" ADD CONSTRAINT "payment_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment" ADD CONSTRAINT "payment_storeCode_ledgerAccountId_fkey" FOREIGN KEY ("storeCode", "ledgerAccountId") REFERENCES "ledgerAccount"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimate" ADD CONSTRAINT "estimate_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimate" ADD CONSTRAINT "estimate_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimate" ADD CONSTRAINT "estimate_convertedOrderId_fkey" FOREIGN KEY ("convertedOrderId") REFERENCES "order"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimate" ADD CONSTRAINT "estimate_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateItem" ADD CONSTRAINT "estimateItem_estimateId_fkey" FOREIGN KEY ("estimateId") REFERENCES "estimate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateItem" ADD CONSTRAINT "estimateItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateItem" ADD CONSTRAINT "estimateItem_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateItem" ADD CONSTRAINT "estimateItem_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateStatusHistory" ADD CONSTRAINT "estimateStatusHistory_estimateId_fkey" FOREIGN KEY ("estimateId") REFERENCES "estimate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estimateStatusHistory" ADD CONSTRAINT "estimateStatusHistory_changedById_fkey" FOREIGN KEY ("changedById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactMessage" ADD CONSTRAINT "ContactMessage_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscriber" ADD CONSTRAINT "Subscriber_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES "users"("userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturn" ADD CONSTRAINT "orderReturn_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturn" ADD CONSTRAINT "orderReturn_exchangeOrderId_fkey" FOREIGN KEY ("exchangeOrderId") REFERENCES "order"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturn" ADD CONSTRAINT "orderReturn_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturn" ADD CONSTRAINT "orderReturn_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturnItem" ADD CONSTRAINT "orderReturnItem_returnId_fkey" FOREIGN KEY ("returnId") REFERENCES "orderReturn"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturnItem" ADD CONSTRAINT "orderReturnItem_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "orderItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturnItem" ADD CONSTRAINT "orderReturnItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturnItem" ADD CONSTRAINT "orderReturnItem_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderReturnItem" ADD CONSTRAINT "orderReturnItem_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ledgerAccount" ADD CONSTRAINT "ledgerAccount_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ledgerAccount" ADD CONSTRAINT "ledgerAccount_storeCode_parentId_fkey" FOREIGN KEY ("storeCode", "parentId") REFERENCES "ledgerAccount"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financialYear" ADD CONSTRAINT "financialYear_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financialYear" ADD CONSTRAINT "financialYear_closedById_fkey" FOREIGN KEY ("closedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalEntry" ADD CONSTRAINT "journalEntry_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalEntry" ADD CONSTRAINT "journalEntry_financialYearId_fkey" FOREIGN KEY ("financialYearId") REFERENCES "financialYear"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalEntry" ADD CONSTRAINT "journalEntry_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalEntry" ADD CONSTRAINT "journalEntry_reversesEntryId_fkey" FOREIGN KEY ("reversesEntryId") REFERENCES "journalEntry"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalLine" ADD CONSTRAINT "journalLine_journalEntryId_fkey" FOREIGN KEY ("journalEntryId") REFERENCES "journalEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalLine" ADD CONSTRAINT "journalLine_storeCode_ledgerAccountId_fkey" FOREIGN KEY ("storeCode", "ledgerAccountId") REFERENCES "ledgerAccount"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journalLine" ADD CONSTRAINT "journalLine_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "paymentAllocation" ADD CONSTRAINT "paymentAllocation_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "paymentAllocation" ADD CONSTRAINT "paymentAllocation_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "paymentAllocation" ADD CONSTRAINT "paymentAllocation_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accountingAuditLog" ADD CONSTRAINT "accountingAuditLog_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accountingAuditLog" ADD CONSTRAINT "accountingAuditLog_performedById_fkey" FOREIGN KEY ("performedById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_storeCode_fkey" FOREIGN KEY ("storeCode") REFERENCES "store"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_storeCode_expenseAccountId_fkey" FOREIGN KEY ("storeCode", "expenseAccountId") REFERENCES "ledgerAccount"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_storeCode_paidFromAccountId_fkey" FOREIGN KEY ("storeCode", "paidFromAccountId") REFERENCES "ledgerAccount"("storeCode", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "supplier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_taxId_fkey" FOREIGN KEY ("taxId") REFERENCES "taxes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "expense"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES "users"("userId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandNameToCategory" ADD CONSTRAINT "_BrandNameToCategory_A_fkey" FOREIGN KEY ("A") REFERENCES "brandName"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandNameToCategory" ADD CONSTRAINT "_BrandNameToCategory_B_fkey" FOREIGN KEY ("B") REFERENCES "category"("id") ON DELETE CASCADE ON UPDATE CASCADE;
