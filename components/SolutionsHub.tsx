"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATALOG_STATS, PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const TABS = [
  { id: "featured", label: "Онцлох шийдлүүд" },
  { id: "220591", label: "Хөлсний мангас (4)" },
  { id: "285507", label: "Глюкоз хэмжигч (7)" },
  { id: "220593", label: "Шархны мангас (19)" },
  { id: "220702", label: "Арьс арчилгаа (9)" },
  { id: "222197", label: "Цэх суулгагч (3)" },
  { id: "sale", label: `Хямдрал (${CATALOG_STATS.onSaleProducts})` },
];

export function SolutionsHub() {
  const [tab, setTab] = useState("featured");

  const items = useMemo(() => {
    if (tab === "featured") return PRODUCTS.filter((p) => p.inStock).slice(0, 8);
    if (tab === "sale") return PRODUCTS.filter((p) => p.salePrice !== null).slice(0, 8);
    const catNum = Number(tab);
    return PRODUCTS.filter((p) => p.categoryIds.includes(catNum)).slice(0, 8);
  }, [tab]);

  return (
    <section className="section-block" aria-labelledby="solutions-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Curated Medical &amp; Wellness Catalog</span>
            <h2 id="solutions-heading" className="section-title">
              Асуудал бүрд зориулсан клиникийн шийдэл
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-lab">
            Бүх {CATALOG_STATS.totalProducts} бүтээгдэхүүн <ArrowRight size={15} />
          </Link>
        </div>

        <div className="morph-tab-row" role="tablist" aria-label="Эрүүл мэндийн ангилал">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`morph-tab-btn${active ? " active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {active && (
                  <motion.span
                    layoutId="em-active-pill"
                    className="morph-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="product-grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
          >
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
