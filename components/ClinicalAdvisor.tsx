"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Droplets, MapPin, MessageCircle, Send, X } from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type Tab = "chat" | "guide" | "zone";

const FAQS = [
  {
    q: "Perspirex яаж түрхэх вэ?",
    a: "Шөнө унтахын өмнө бүрэн хуурай, цэвэр, гэмтээгүй арьсанд нимгэн түрхээд өглөө савантай усаар угаана. 1 түрхэлт 3–5 хоног үйлчилнэ.",
  },
  {
    q: "Хүргэлт хэд вэ?",
    a: "90,000₮-өөс дээш захиалга УБ хотод ҮНЭГҮЙ (доош 6,500₮). Өглөө 11:30-с өмнө шалгаад 24–48 цагт хүргэнэ.",
  },
  {
    q: "eBarimt хэрхэн авах вэ?",
    a: "Бараагаа хүлээн авсны дараа захиалгад оруулсан имэйл хаяг руу тань eBarimt автоматаар илгээгдэнэ.",
  },
];

export function ClinicalAdvisor() {
  const { advisorOpen, setAdvisorOpen } = useStore();
  const [tab, setTab] = useState<Tab>("chat");
  const [msgs, setMsgs] = useState<Array<{ from: "bot" | "user"; text: string }>>([
    {
      from: "bot",
      text: "Сайн байна уу? Eruulmend (Perspirex Mongolia) клиникийн зөвлөх байна. Хөлс дарагч, сахар хэмжигч болон хүргэлтийн талаар асуугаарай.",
    },
  ]);
  const [input, setInput] = useState("");

  const send = (e: FormEvent) => {
    e.preventDefault();
    const txt = input.trim();
    if (!txt) return;
    setMsgs((p) => [
      ...p,
      { from: "user", text: txt },
      {
        from: "bot",
        text: `Хүсэлт хүлээн авлаа. Зөвлөхтэй шууд холбогдох бол ${STORE.phone}, яаралтай хүргэлт бол ${STORE.deliveryPhone} руу залгаарай.`,
      },
    ]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {advisorOpen && (
          <motion.div
            className="advisor-panel"
            role="dialog"
            aria-label="Eruulmend зөвлөх"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.9rem 1.05rem", background: "var(--bg-lab)", color: "var(--ink-light)", borderBottom: "1px solid var(--border-lab)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="brand-crest" style={{ width: "36px", height: "36px" }}>
                  <Image src={STORE.logo} alt="Eruulmend" width={36} height={36} style={{ objectFit: "cover" }} />
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: "0.84rem" }}>ERUULMEND ЗӨВЛӨХ</strong>
                  <span style={{ fontSize: "0.68rem", color: "var(--accent-ice)" }}>
                    Лавлах: {STORE.phone} · Хүргэлт: {STORE.deliveryPhone}
                  </span>
                </div>
              </div>
              <button type="button" onClick={() => setAdvisorOpen(false)} style={{ background: "transparent", border: "none", color: "var(--ink-light)", cursor: "pointer" }} aria-label="Хаах">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
              {[
                { id: "chat" as const, icon: MessageCircle, label: "Зөвлөх" },
                { id: "guide" as const, icon: Droplets, label: "Заавар" },
                { id: "zone" as const, icon: MapPin, label: "Бүс" },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.3rem",
                      padding: "0.65rem 0.3rem",
                      border: "none",
                      borderBottom: tab === t.id ? "2px solid var(--accent-aqua)" : "2px solid transparent",
                      background: "transparent",
                      fontSize: "0.73rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <Icon size={13} /> {t.label}
                  </button>
                );
              })}
            </div>

            {tab === "chat" && (
              <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "330px" }}>
                <div style={{ flex: 1, overflowY: "auto", padding: "0.9rem", display: "grid", gap: "0.6rem", alignContent: "start" }}>
                  {msgs.map((m, i) => (
                    <div
                      key={`${m.from}-${i}`}
                      style={{
                        justifySelf: m.from === "user" ? "end" : "start",
                        maxWidth: "86%",
                        padding: "0.65rem 0.85rem",
                        borderRadius: "10px",
                        fontSize: "0.8rem",
                        background: m.from === "user" ? "var(--bg-lab)" : "var(--bg-canvas)",
                        color: m.from === "user" ? "var(--ink-light)" : "var(--ink-primary)",
                      }}
                    >
                      {m.text}
                    </div>
                  ))}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {FAQS.map((f) => (
                      <button
                        key={f.q}
                        type="button"
                        className="filter-chip"
                        style={{ fontSize: "0.68rem", padding: "0.3rem 0.65rem" }}
                        onClick={() => setMsgs((p) => [...p, { from: "user", text: f.q }, { from: "bot", text: f.a }])}
                      >
                        {f.q}
                      </button>
                    ))}
                  </div>
                </div>
                <form onSubmit={send} style={{ display: "flex", gap: "0.45rem", padding: "0.7rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <input className="field-input" style={{ minHeight: "38px", fontSize: "0.8rem" }} placeholder="Асуултаа бичнэ үү..." value={input} onChange={(e) => setInput(e.target.value)} />
                  <button type="submit" className="btn btn-lab" style={{ minHeight: "38px", padding: "0 0.85rem" }} aria-label="Илгээх"><Send size={14} /></button>
                </form>
              </div>
            )}

            {tab === "guide" && (
              <div style={{ padding: "1.05rem", display: "grid", gap: "0.55rem", fontSize: "0.82rem" }}>
                <strong>Perspirex зөв хэрэглэх протокол:</strong>
                {[
                  "01. Унтахын өмнө бүрэн хуурай арьсанд түрхэнэ",
                  "02. Үс авснаас хойш 48 цагийн дотор түрхэхгүй",
                  "03. Өглөө босоод савантай усаар угаана",
                  "04. Эхний 7 хоногт 2–3 шөнө, цаашид 7 хоногт 1–2 шөнө",
                ].map((line) => (
                  <div key={line} style={{ padding: "0.55rem 0.75rem", background: "var(--bg-canvas)", borderRadius: "8px" }}>
                    {line}
                  </div>
                ))}
              </div>
            )}

            {tab === "zone" && (
              <div style={{ padding: "1.05rem", display: "grid", gap: "0.65rem", fontSize: "0.82rem" }}>
                <strong>Хүргэлтийн бүс ба нөхцөл:</strong>
                <div>• {STORE.deliveryZones}</div>
                <div>• 90,000₮+ захиалга үнэгүй (доош 6,500₮)</div>
                <div>• Өглөө 11:30 нэгдсэн шалгалт → 24–48ц хүргэлт</div>
                <div>• Яаралтай лавлах: <a href={STORE.deliveryPhoneHref}><strong>{STORE.deliveryPhone}</strong></a></div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="advisor-fab"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setAdvisorOpen(!advisorOpen)}
        aria-label="Eruulmend зөвлөх"
      >
        <span className="brand-crest" style={{ width: "32px", height: "32px" }}>
          <Image src={STORE.logo} alt="EM" width={32} height={32} style={{ objectFit: "cover" }} />
        </span>
        <span>{advisorOpen ? "Хаах" : "Зөвлөх"}</span>
      </motion.button>
    </>
  );
}
