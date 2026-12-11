import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";

const PILLARS = [
  {
    tone: "ocean",
    tag: "Дани улс · 3–5 хоног",
    title: "Хөлсний мангас · Perspirex",
    desc: "Суга, гар, хөлийн хөлрөлтийг клиникийн түвшинд зогсоох №1 бүтээгдэхүүн.",
    href: "/catalog?category=220591",
    productId: 585117,
    accent: "var(--c-ocean)",
  },
  {
    tone: "coral",
    tag: "19 төрөл · Анхны тусламж",
    title: "Шархны мангас · Healfast",
    desc: "Түлэгдэлт, шарх эдгээх наалт, судасны даралтат оймс болон Heat It.",
    href: "/catalog?category=220593",
    productId: 921162,
    accent: "var(--c-coral)",
  },
  {
    tone: "amber",
    tag: "Швейцарь · Нарийвчлал",
    title: "Глюкоз хэмжигч · Ascensia",
    desc: "CONTOUR PLUS сахар хэмжигч, 21 хоногийн Instara мэдрэгч, тестийн тууз.",
    href: "/catalog?category=285507",
    productId: 690358,
    accent: "var(--c-amber)",
  },
  {
    tone: "mint",
    tag: "Итали & Солонгос",
    title: "Арьс & Нуруу · Erbagil · Curble",
    desc: "Озоны эмчилгээний арьс арчилгаа болон нуруу тэгш суулгагч сандал.",
    href: "/catalog?category=220702",
    productId: 585121,
    accent: "var(--c-mint)",
  },
];

export function CategoryBento() {
  return (
    <section className="section-block alt" aria-labelledby="pillars-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">4 чиглэлийн эрүүл мэндийн шийдэл</span>
            <h2 id="pillars-heading" className="section-title">
              Хэрэгцээгээрээ сонгох
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-outline">
            Бүх 8 ангилал <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="pillar-bento-grid">
          {PILLARS.map((item) => {
            const prod = PRODUCTS.find((p) => p.id === item.productId);
            return (
              <Link key={item.title} href={item.href} className={`pillar-card ${item.tone}`}>
                <div>
                  <div className="pillar-thumb">
                    {prod && (
                      <Image
                        src={prod.images[0]}
                        alt={item.title}
                        fill
                        sizes="(max-width: 560px) 90vw, 24vw"
                        style={{ objectFit: "contain", padding: "0.55rem" }}
                      />
                    )}
                  </div>
                  <small style={{ fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: item.accent }}>
                    {item.tag}
                  </small>
                  <h3 className="display-font" style={{ fontSize: "1.05rem", fontWeight: 800, margin: "0.3rem 0 0.35rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--ink-secondary)", lineHeight: 1.48 }}>
                    {item.desc}
                  </p>
                </div>

                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", marginTop: "0.85rem", fontSize: "0.76rem", fontWeight: 800, color: item.accent }}>
                  Үзэх <ArrowUpRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
