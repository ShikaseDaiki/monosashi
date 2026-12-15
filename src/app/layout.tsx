import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { NextAuthProvider } from "./components/Provider";
import SideMenu from "./components/SideMenu";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "monosashi",
  description: "monosashi",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <NextAuthProvider>
          <Header />
          <div className="flex">
            <SideMenu />
            <main className="w-full mt-8">{children}</main>
          </div>
        </NextAuthProvider>
      </body>
    </html>
  );
}
