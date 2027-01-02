import { DeletedItems } from "@/app/components/DeletedItems";
import { LoadingIcon } from "@/app/components/LoadingIcon";
import { Suspense } from "react";

export default function TrashPage() {
  return (
    <div>
      <Suspense fallback={<LoadingIcon />}>
        <DeletedItems />
      </Suspense>
    </div>
  );
}
