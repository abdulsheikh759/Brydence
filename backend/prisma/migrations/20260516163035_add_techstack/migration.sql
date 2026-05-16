-- CreateTable
CREATE TABLE "ProductTechStack" (
    "productId" TEXT NOT NULL,
    "techStackId" TEXT NOT NULL,

    CONSTRAINT "ProductTechStack_pkey" PRIMARY KEY ("productId","techStackId")
);

-- CreateTable
CREATE TABLE "TechStack" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "TechStack_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TechStack_name_key" ON "TechStack"("name");

-- AddForeignKey
ALTER TABLE "ProductTechStack" ADD CONSTRAINT "ProductTechStack_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductTechStack" ADD CONSTRAINT "ProductTechStack_techStackId_fkey" FOREIGN KEY ("techStackId") REFERENCES "TechStack"("id") ON DELETE CASCADE ON UPDATE CASCADE;
