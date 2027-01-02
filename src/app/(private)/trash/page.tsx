import { DeletedItems } from "@/app/components/DeletedItems";
import { LoadingIcon } from "@/app/components/LoadingIcon";
import { Suspense } from "react";

export default function TrashPage() {
  return (
    <div>
      <h1 className="p-4">ゴミ箱</h1>
      <Suspense fallback={<LoadingIcon />}>
        <DeletedItems />
      </Suspense>
    </div>
  );
}
