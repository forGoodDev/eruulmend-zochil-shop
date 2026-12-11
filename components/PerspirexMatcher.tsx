"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Droplets, Moon, ShoppingBag } from "lucide-react";
import { getProductById } from "@/lib/catalog";
import { formatMnt, getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type Zone = "underarm" | "handsfeet";
type Strength = "sensitive" | "moderate" | "strong";

export function PerspirexMatcher() {
  const { addToCart } = useStore();
  const [zone, setZone] = useState<Zone>("underarm");
  const [strength, setStrength] = useState<Strength>("moderate");

  const recommendedId =
    zone === "handsfeet"
      ? 585148
      : strength === "sensitive"
        ? 585121
        : strength === "strong"
          ? 585124
          : 585117;

  const product = getProductById(recommendedId);

  const clinicalNote =
    zone === "handsfeet"
      ? "Гарын алга, хөлийн улны их хөлрөлтөд зориулсан 100мл шингэн лосьон — нэг удаагийн түрхэлт 3–5 хоног үйлчилнэ."
      : strength === "sensitive"
        ? "Арьс хамгаалах Cpx системтэй Comfort загвар — эмзэг арьстай болон анх удаа хэрэглэж буй хүмүүст төгс тохирно (2–3 хоног)."
        : strength === "strong"
          ? "Хамгийн хүчтэй клиникийн Strong томьёо — их хэмжээгээр хөлөрдөг хүмүүст 5 хүртэл хоног хуурай байдлыг хадгална."
          : "Дэлхий даяар №1 борлуулалттай Original загвар — дунд болон их хөлрөлтийг 3–5 хоног найдвартай зогсооно.";

  return (
    <section id="matcher" className="section-block lab-dark" aria-labelledby="matcher-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-ice)" }}>
              Perspirex Clinical Selector · 15 секунд
            </span>
            <h2 id="matcher-heading" className="section-title">
              Өөрт яг тохирох Perspirex сонгох
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: "46ch", fontSize: "0.9rem", color: "var(--ink-light-muted)" }}>
            Хөлрөх хэсэг болон эрчмээ сонгоно уу — Данийн клиникийн стандартын дагуу
            яг тохирох хувилбар болон шөнийн хэрэглээний зааврыг гаргана.
          </p>
        </div>

        <div className="matcher-grid">
          <div className="matcher-controls">
            <div>
              <strong style={{ display: "block", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-ice)", marginBottom: "0.65rem" }}>
                1. Хөлрөх хэсэг
              </strong>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <button
                  type="button"
                  onClick={() => setZone("underarm")}
                  className={zone === "underarm" ? "btn btn-cryo" : "btn btn-glass-light"}
                >
                  Суганы хөлрөлт
                </button>
                <button
                  type="button"
                  onClick={() => setZone("handsfeet")}
                  className={zone === "handsfeet" ? "btn btn-cryo" : "btn btn-glass-light"}
                >
                  Гарын алга &amp; Хөлийн ул
                </button>
              </div>
            </div>

            {zone === "underarm" && (
              <div>
                <strong style={{ display: "block", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-ice)", marginBottom: "0.65rem" }}>
                  2. Хөлрөлтийн түвшин &amp; Арьсны мэдрэг байдал
                </strong>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.55rem" }}>
                  {[
                    { id: "sensitive" as const, label: "Эмзэг арьс", dot: "#4dda9b" },
                    { id: "moderate" as const, label: "Дунд зэрэг", dot: "#38c2ff" },
                    { id: "strong" as const, label: "Хүчтэй хөлрөлт", dot: "#ff7286" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStrength(opt.id)}
                      className={strength === opt.id ? "btn btn-cryo" : "btn btn-glass-light"}
                      style={{ padding: "0.5rem 0.65rem", fontSize: "0.74rem" }}
                    >
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: opt.dot }} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ padding: "1rem", borderRadius: "12px", background: "rgba(90, 228, 236, 0.08)", border: "1px solid var(--border-lab)", fontSize: "0.84rem", display: "grid", gap: "0.45rem" }}>
              <strong style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--accent-ice)" }}>
                <Moon size={15} /> Зөв хэрэглэх 3 алхам (Хамгийн чухал!)
              </strong>
              <span>1. Шөнө унтахын өмнө бүрэн хуурай, цэвэр, гэмтээгүй арьсанд нимгэн түрхэнэ.</span>
              <span>2. Өглөө босоод савантай усаар угаана — дахин түрхэх шаардлагагүй.</span>
              <span>3. Эхний 7 хоногт 2–3 шөнө хэрэглээд, цаашид 7 хоногт 1–2 удаа хангалттай.</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {product && (
              <motion.div
                key={product.id}
                className="matcher-result"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "1.1rem", alignItems: "center" }}>
                  <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#fff", borderRadius: "12px", overflow: "hidden" }}>
                    <Image src={product.images[0]} alt={product.name} fill sizes="140px" style={{ objectFit: "contain", padding: "0.4rem" }} />
                  </div>
                  <div>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--accent-ice)" }}>
                      <Droplets size={13} /> Танд санал болгох загвар
                    </span>
                    <h3 className="display-font" style={{ fontSize: "1.18rem", margin: "0.25rem 0 0.35rem" }}>
                      {product.name}
                    </h3>
                    <strong style={{ fontSize: "1.2rem", color: "var(--accent-ice)" }}>
                      {formatMnt(getEffectivePrice(product.price, product.salePrice))}
                    </strong>
                    <div style={{ fontSize: "0.78rem", color: product.inStock ? "#70dfa9" : "#ff7e8d", fontWeight: 700, marginTop: "0.2rem" }}>
                      <CheckCircle2 size={13} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
                      {product.inStock ? `Бэлэн нөөц: ${product.stock} ш` : "Одоогоор түр дууссан (Зөвлөхөд дугаараа үлдээх)"}
                    </div>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-light-muted)" }}>
                  {clinicalNote}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                  <button
                    type="button"
                    className="btn btn-cryo"
                    style={{ flex: "1 1 180px" }}
                    disabled={!product.inStock}
                    onClick={() => addToCart(product, null, true)}
                  >
                    <ShoppingBag size={15} /> {product.inStock ? "Сагсанд нэмэх" : "Түр дууссан"}
                  </button>
                  <Link href={`/products/${product.id}`} className="btn btn-glass-light">
                    Дэлгэрэнгүй үзэх
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
