import { Suspense } from "react";
import DomainBoard from "./components/DomainBoard";

export default async function Home() {
  return (
    <div>
      <main>メインページ</main>
      <Suspense fallback={<div>Loading...</div>}>
        <DomainBoard />
      </Suspense>
    </div>
  );
}
