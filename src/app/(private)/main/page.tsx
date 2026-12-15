import { Suspense } from "react";
import DomainBoard from "../../components/DomainBoard";

export default function MainPage() {
  return (
    <div className="">
      <Suspense fallback={<div>Loading...</div>}>
        <DomainBoard />
      </Suspense>
    </div>
  );
}
