-- AlterTable
ALTER TABLE "item_categories" ADD COLUMN     "order" INTEGER;

-- AlterTable
ALTER TABLE "items" ADD COLUMN     "deleted_at" TIMESTAMP(0);

