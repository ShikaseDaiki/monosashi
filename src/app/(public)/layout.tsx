import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "../globals.css";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return <main className="w-full mt-8">{children}</main>;
}
