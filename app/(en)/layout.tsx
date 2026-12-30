import type { Viewport } from "next";
import "../globals.css";
import Shell from "@/components/Shell";
import { devaWords, latin } from "@/lib/fonts";
import { layoutMeta } from "@/lib/seo";

export const metadata = layoutMeta("en");
export const viewport: Viewport = { themeColor: "#360a26" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${latin.variable} ${devaWords.variable}`}>
      <Shell locale="en">{children}</Shell>
    </html>
  );
}
