import { Suspense } from "react";
import Domains from "./components/Domains";

export default async function Home() {
  return (
    <div>
      <main>メインページ</main>
      <Suspense fallback={<div>Loading...</div>}>
        <Domains />
      </Suspense>
    </div>
  );
}
