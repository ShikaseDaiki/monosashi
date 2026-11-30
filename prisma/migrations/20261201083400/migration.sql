-- DropForeignKey
ALTER TABLE "domains" DROP CONSTRAINT "domains_horizontal_axis_id_fkey";

-- DropForeignKey
ALTER TABLE "domains" DROP CONSTRAINT "domains_vertical_axis_id_fkey";

-- AlterTable
ALTER TABLE "domains" DROP COLUMN "horizontal_axis_id",
DROP COLUMN "vertical_axis_id",
ADD COLUMN     "horizontal_axis_option_id" TEXT NOT NULL,
ADD COLUMN     "vertical_axis_option_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_vertical_axis_option_id_fkey" FOREIGN KEY ("vertical_axis_option_id") REFERENCES "axis_options"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_horizontal_axis_option_id_fkey" FOREIGN KEY ("horizontal_axis_option_id") REFERENCES "axis_options"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

