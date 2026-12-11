"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Droplets, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { CATALOG_STATS, getProductById } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { RippleFieldCanvas } from "./RippleFieldCanvas";

const HERO_TIERS = [
  { id: 585117, short: "Original", badge: "3–5 хоног · Дунд хөлрөлт", accent: "#00a2dc" },
  { id: 585124, short: "Strong", badge: "5 хоног · Хүчтэй хөлрөлт", accent: "#1d57a8" },
  { id: 585121, short: "Comfort", badge: "2–3 хоног · Эмзэг арьс", accent: "#67ba41" },
  { id: 798936, short: "21-Day CGM", badge: "21 хоног тогтмол сахар хэмжигч", accent: "#df4353" },
];

const SOLUTION_PORTALS = [
  { label: "Хөлсний мангас · Perspirex", href: "/catalog?category=220591" },
  { label: "Шархны мангас · Healfast", href: "/catalog?category=220593" },
  { label: "Глюкоз хэмжигч · Ascensia", href: "/catalog?category=285507" },
  { label: "Цэх суулгагч · Curble Chair", href: "/catalog?category=222197" },
];

export function CryoHero3D() {
  const { addToCart, setQuickViewProduct } = useStore();
  const [tierIdx, setTierIdx] = useState(0);

  const activeTier = HERO_TIERS[tierIdx];
  const product = getProductById(activeTier.id);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 130, damping: 18 });
  const ry = useSpring(rawRy, { stiffness: 130, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 9);
    rawRy.set((px - 0.5) * 11);
  };

  const onLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <section className="hero-cryo">
      <RippleFieldCanvas />

      <div className="container">
        <div className="hero-cryo-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow" style={{ color: "var(--accent-ice)" }}>
              Nordic Clinical Care · Official Perspirex Mongolia
            </span>
            <h1 className="hero-headline">
              3–5 Хоног <span className="cryo-text">Хөлсгүй</span>.
              <br />
              Клиникийн Эрүүл Мэнд.
            </h1>
            <p className="hero-lead">{STORE.taglineMn}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a href="#matcher" className="btn btn-cryo">
                <Droplets size={16} /> 15 сек · Perspirex тест
              </a>
              <Link href="/catalog" className="btn btn-glass-light">
                Бүх {CATALOG_STATS.totalProducts} бүтээгдэхүүн <ArrowRight size={15} />
              </Link>
            </div>

            <div className="hero-portals" aria-label="Гол шийдлүүд">
              {SOLUTION_PORTALS.map((p) => (
                <Link key={p.href} href={p.href} className="portal-chip">
                  <span>{p.label}</span>
                  <ArrowUpRight size={15} color="var(--accent-ice)" />
                </Link>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.6rem", fontSize: "0.78rem", color: "var(--ink-light-muted)" }}>
              <span>
                <strong className="display-font" style={{ color: "var(--accent-ice)", fontSize: "1.35rem" }}>
                  {CATALOG_STATS.inStockProducts}
                </strong>{" "}
                бэлэн загвар
              </span>
              <span>
                <strong className="display-font" style={{ color: "var(--accent-ice)", fontSize: "1.35rem" }}>
                  {CATALOG_STATS.totalStockUnits}
                </strong>{" "}
                нийт үлдэгдэл
              </span>
              <span>
                <strong className="display-font" style={{ color: "var(--accent-ice)", fontSize: "1.35rem" }}>
                  90,000₮+
                </strong>{" "}
                үнэгүй хүргэлт
              </span>
            </div>
          </motion.div>

          {/* Interactive 3D Clinical Protection Pedestal */}
          <motion.div
            className="pedestal-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.14 }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <motion.div
              className="pedestal-chamber"
              style={{ rotateX: rx, rotateY: ry }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-ice)" }}>
                  <ShieldCheck size={15} /> {activeTier.badge}
                </span>
                {product && (
                  <span className="tag-pill clinical">Бэлэн: {product.stock} ш</span>
                )}
              </div>

              <div
                className="pedestal-bottle-box"
                onClick={() => product && setQuickViewProduct(product)}
                style={{ cursor: "pointer" }}
              >
                <AnimatePresence mode="wait">
                  {product && (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.92, rotateY: -18 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.94, rotateY: 18 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      style={{ position: "relative", width: "100%", height: "100%" }}
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        priority
                        sizes="(max-width: 980px) 92vw, 44vw"
                        style={{ objectFit: "contain", padding: "1rem" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pedestal-switcher" role="tablist" aria-label="Клиникийн түвшин сонгох">
                {HERO_TIERS.map((tier, idx) => (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === tierIdx}
                    className={`tier-btn${idx === tierIdx ? " active" : ""}`}
                    onClick={() => setTierIdx(idx)}
                  >
                    {tier.short}
                  </button>
                ))}
              </div>

              {product && (
                <div className="pedestal-footer">
                  <div>
                    <small style={{ color: "var(--accent-ice)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.12em", display: "block" }}>
                      {product.brand}
                    </small>
                    <strong style={{ fontSize: "0.96rem", display: "block" }}>{product.name}</strong>
                    <strong className="display-font" style={{ fontSize: "1.35rem", color: "var(--accent-ice)" }}>
                      {formatMnt(getEffectivePrice(product.price, product.salePrice))}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn btn-cryo"
                    style={{ minHeight: "42px", padding: "0.45rem 1.15rem" }}
                    onClick={() => addToCart(product, null, true)}
                  >
                    <ShoppingBag size={15} /> Сагслах
                  </button>
                </div>
              )}

              <div style={{ marginTop: "0.7rem", fontSize: "0.72rem", color: "var(--ink-light-muted)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Sparkles size={13} color="var(--accent-ice)" />
                <span>2+ бүтээгдэхүүнд -8% · 3+ эрүүл мэндийн багцад -12% шууд хөнгөлөлт</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
