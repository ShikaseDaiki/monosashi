import { ItemDetail } from "@/app/components/ItemDetail";
import React, { Suspense } from "react";

export default function ItemDetailPage({ params }: ItemPageParams) {
  return (
    <div>
      <h2>アイテム詳細ページ</h2>
      <Suspense fallback={<div>Loading...</div>}>
        <ItemDetail params={params} />
      </Suspense>
    </div>
  );
}
