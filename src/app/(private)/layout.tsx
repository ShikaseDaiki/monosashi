import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import SideMenu from "../components/SideMenu";

export default function PrivateLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex">
      <SideMenu />
      <main className="w-full mt-8">{children}</main>
    </div>
  );
}
