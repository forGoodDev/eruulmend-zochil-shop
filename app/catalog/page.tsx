import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/CatalogView";
import { CATALOG_STATS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бүх бүтээгдэхүүн — Каталог",
  description: `Eruulmend (Perspirex Mongolia) дэлгүүрийн ${CATALOG_STATS.totalProducts} эрүүл мэнд, гоо сайхны бүтээгдэхүүн ба бодит үлдэгдэл.`,
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <section className="section-block">
          <div className="container">Каталог ачаалж байна...</div>
        </section>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
