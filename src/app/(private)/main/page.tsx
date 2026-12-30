import { Suspense } from "react";
import DomainBoard from "../../components/DomainBoard";
import { LoadingIcon } from "@/app/components/LoadingIcon";

export default function MainPage() {
  return (
    <div className="">
      <Suspense fallback={<LoadingIcon />}>
        <DomainBoard />
      </Suspense>
    </div>
  );
}
