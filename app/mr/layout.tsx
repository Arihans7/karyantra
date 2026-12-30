import type { Viewport } from "next";
import "../globals.css";
import Shell from "@/components/Shell";
import { latin } from "@/lib/fonts";
import { deva } from "@/lib/fonts.mr";
import { layoutMeta } from "@/lib/seo";

export const metadata = layoutMeta("mr");
export const viewport: Viewport = { themeColor: "#360a26" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr-IN" className={`${latin.variable} ${deva.variable}`}>
      <Shell locale="mr">{children}</Shell>
    </html>
  );
}
