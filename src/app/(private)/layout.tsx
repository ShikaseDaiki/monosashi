import { Suspense } from "react";
import AuthenticatedLayout from "./authenticatedLayout";
import { LoadingIcon } from "../components/LoadingIcon";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingIcon />}>
      <AuthenticatedLayout>{children}</AuthenticatedLayout>
    </Suspense>
  );
}
