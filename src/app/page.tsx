import { Suspense } from "react";
import Items from "./components/Items";

export default async function Home() {
  return (
    <div>
      <main>
        メインページ
      </main>
      <Suspense fallback={<div>Loading...</div>}>
        <Items />
      </Suspense>
    </div>
  );
}
