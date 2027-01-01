import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import Shell from "@/components/Shell";
import { devaWords, latin } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: "Page not found | Karyantra", robots: { index: false } };

/** One page for both languages, because an unknown address has no language. */
export default function NotFound() {
  const en = ui("en").lost;
  const mr = ui("mr").lost;
  return (
    <html lang="en-IN" className={`${latin.variable} ${devaWords.variable}`}>
      <Shell locale="en">
        <section className="page-hero" data-still="bearing">
          <Image className="page-hero-still" src="/render/bearing.webp" alt="" width={2400} height={1350} sizes="(min-width: 900px) 70vw, 100vw" priority />
          <div className="wrap">
            <h1 className="display">{en.title}</h1>
            <p className="lead">{en.text}</p>
            <div className="actions">
              <Link href="/" className="btn btn-solid">{en.home}</Link>
              <Link href="/services" className="btn btn-line">{en.services}</Link>
            </div>
            <p className="lead deva" lang="mr">{mr.title}. <a href="/mr">{mr.home}</a></p>
          </div>
        </section>
      </Shell>
    </html>
  );
}
