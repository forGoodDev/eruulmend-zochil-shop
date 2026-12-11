"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Droplets, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { formatMnt, getEffectivePrice, STORE } from "@/lib/store";
import { CATALOG_STATS, getProductById } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { RippleFieldCanvas } from "./RippleFieldCanvas";

const HERO_TIERS = [
  {
    id: 585117,
    short: "Original",
    badge: "3–5 хоног · Дунд хөлрөлт",
    bg: "linear-gradient(150deg, rgba(0, 149, 217, 0.34), rgba(14, 28, 58, 0.92))",
    border: "rgba(92, 211, 255, 0.55)",
    dot: "#38c2ff",
  },
  {
    id: 585124,
    short: "Strong",
    badge: "5 хоног · Хүчтэй хөлрөлт",
    bg: "linear-gradient(150deg, rgba(39, 86, 184, 0.42), rgba(14, 24, 54, 0.94))",
    border: "rgba(122, 166, 255, 0.55)",
    dot: "#7aa6ff",
  },
  {
    id: 585121,
    short: "Comfort",
    badge: "2–3 хоног · Эмзэг арьс",
    bg: "linear-gradient(150deg, rgba(29, 143, 98, 0.36), rgba(12, 34, 42, 0.92))",
    border: "rgba(77, 218, 155, 0.55)",
    dot: "#4dda9b",
  },
  {
    id: 798936,
    short: "21-Day CGM",
    badge: "21 хоног сахар хэмжигч",
    bg: "linear-gradient(150deg, rgba(220, 60, 82, 0.36), rgba(32, 16, 40, 0.92))",
    border: "rgba(255, 114, 134, 0.55)",
    dot: "#ff7286",
  },
];

export function CryoHero3D() {
  const { addToCart, setQuickViewProduct } = useStore();
  const [tierIdx, setTierIdx] = useState(0);

  const activeTier = HERO_TIERS[tierIdx];
  const product = getProductById(activeTier.id);
  const contourPack = getProductById(690358);
  const heatIt = getProductById(921162);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 130, damping: 18 });
  const ry = useSpring(rawRy, { stiffness: 130, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 7.5);
    rawRy.set((px - 0.5) * 9.5);
  };

  const onLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <section className="hero-cryo">
      <RippleFieldCanvas />

      <div className="container">
        <div className="hero-bento-grid">
          {/* Column 1: Editorial Story & Clean Hierarchy */}
          <motion.div
            className="hero-story-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div>
              <span className="eyebrow" style={{ color: "#7cd8ff" }}>
                Албан ёсны дистрибьютор · Perspirex Mongolia
              </span>
              <h1 className="hero-headline">
                Шинжлэх ухаанаар батлагдсан{" "}
                <span className="cryo-text">эрүүл мэндийн шийдэл</span>
              </h1>
              <p className="hero-lead">{STORE.taglineMn}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                <a href="#matcher" className="btn btn-coral">
                  <Droplets size={15} /> Perspirex тест
                </a>
                <Link href="/catalog" className="btn btn-glass-light">
                  Каталог ({CATALOG_STATS.totalProducts}) <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="hero-kpi-strip">
              <div>
                <strong style={{ color: "#7cd8ff" }}>{CATALOG_STATS.inStockProducts}</strong>
                <span>Бэлэн бараа</span>
              </div>
              <div>
                <strong style={{ color: "#ff8c9b" }}>{CATALOG_STATS.brandCount}</strong>
                <span>ОУ-ын брэнд</span>
              </div>
              <div>
                <strong style={{ color: "#6ee6ad" }}>90K+</strong>
                <span>Үнэгүй хүргэлт</span>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Dynamic Color-Shifting 3D Clinical Pedestal */}
          <motion.div
            className="pedestal-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.08 }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <motion.div
              className="pedestal-chamber"
              style={{
                rotateX: rx,
                rotateY: ry,
                background: activeTier.bg,
                borderColor: activeTier.border,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.74rem", fontWeight: 700, color: "#ffffff" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: activeTier.dot }} />
                  {activeTier.badge}
                </span>
                {product && (
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "999px", background: "rgba(255,255,255,0.14)" }}>
                    Бэлэн: {product.stock} ш
                  </span>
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
                      initial={{ opacity: 0, scale: 0.93, rotateY: -14 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.94, rotateY: 14 }}
                      transition={{ duration: 0.28 }}
                      style={{ position: "relative", width: "100%", height: "100%" }}
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        priority
                        sizes="(max-width: 980px) 92vw, 36vw"
                        style={{ objectFit: "contain", padding: "0.8rem" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pedestal-switcher" role="tablist" aria-label="Загвар сонгох">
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
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginTop: "0.85rem", paddingTop: "0.8rem", borderTop: "1px solid rgba(255,255,255,0.14)" }}>
                  <div>
                    <strong style={{ fontSize: "0.88rem", display: "block", lineHeight: 1.25 }}>
                      {product.name}
                    </strong>
                    <strong className="display-font" style={{ fontSize: "1.18rem", color: activeTier.dot }}>
                      {formatMnt(getEffectivePrice(product.price, product.salePrice))}
                    </strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-cryo"
                    style={{ minHeight: "38px", padding: "0.4rem 1rem", fontSize: "0.75rem" }}
                    onClick={() => addToCart(product, null, true)}
                  >
                    <ShoppingBag size={14} /> Сагслах
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Column 3: Multi-Color Highlights Bento Stack */}
          <motion.div
            className="hero-side-stack"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
          >
            {contourPack && (
              <button
                type="button"
                className="side-promo-card coral"
                onClick={() => setQuickViewProduct(contourPack)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="tag-pill sale">-38% Багц</span>
                  <ArrowUpRight size={15} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "62px 1fr", gap: "0.7rem", alignItems: "center", marginTop: "0.5rem" }}>
                  <div style={{ position: "relative", width: "62px", height: "62px", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
                    <Image src={contourPack.images[0]} alt={contourPack.name} fill sizes="68px" style={{ objectFit: "contain", padding: "0.2rem" }} />
                  </div>
                  <div>
                    <small style={{ fontSize: "0.66rem", color: "#ffc2ca", fontWeight: 700 }}>ASCENSIA · ГЛЮКОЗ</small>
                    <strong style={{ display: "block", fontSize: "0.82rem", lineHeight: 1.25 }}>CONTOUR PLUS Багц</strong>
                    <span style={{ fontSize: "0.86rem", fontWeight: 800 }}>
                      {formatMnt(getEffectivePrice(contourPack.price, contourPack.salePrice))}
                    </span>
                  </div>
                </div>
              </button>
            )}

            {heatIt && (
              <button
                type="button"
                className="side-promo-card mint"
                onClick={() => setQuickViewProduct(heatIt)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="tag-pill mint">Герман технологи</span>
                  <ArrowUpRight size={15} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "62px 1fr", gap: "0.7rem", alignItems: "center", marginTop: "0.5rem" }}>
                  <div style={{ position: "relative", width: "62px", height: "62px", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
                    <Image src={heatIt.images[0]} alt={heatIt.name} fill sizes="68px" style={{ objectFit: "contain", padding: "0.2rem" }} />
                  </div>
                  <div>
                    <small style={{ fontSize: "0.66rem", color: "#9cf2cb", fontWeight: 700 }}>ШАРХ &amp; ХАТГУУЛТ</small>
                    <strong style={{ display: "block", fontSize: "0.82rem", lineHeight: 1.25 }}>Heat It Загатнаа намдаагч</strong>
                    <span style={{ fontSize: "0.86rem", fontWeight: 800 }}>{formatMnt(heatIt.price)}</span>
                  </div>
                </div>
              </button>
            )}

            <div className="side-promo-card amber">
              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "#ffd591", fontSize: "0.72rem", fontWeight: 700 }}>
                <Truck size={15} /> ХҮРГЭЛТИЙН БАТАЛГАА
              </div>
              <p style={{ margin: "0.35rem 0", fontSize: "0.78rem", color: "#f3e6d3", lineHeight: 1.45 }}>
                Өглөө <strong>11:30</strong> шалгалт · 24–48ц хүргэлт · Имэйлээр <strong>eBarimt</strong>
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.72rem", color: "#ffd591", fontWeight: 700 }}>
                <ShieldCheck size={13} /> Лавлах: {STORE.phone} · {STORE.deliveryPhone}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
