-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "personChargeId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Transaction_personChargeId_key" ON "Transaction"("personChargeId");

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_personChargeId_fkey" FOREIGN KEY ("personChargeId") REFERENCES "PersonCharge"("id") ON DELETE CASCADE ON UPDATE CASCADE;

