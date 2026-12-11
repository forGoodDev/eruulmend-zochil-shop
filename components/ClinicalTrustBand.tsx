"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Sparkles, Truck } from "lucide-react";
import { STORE } from "@/lib/store";

const ZONES = ["Нисэх", "Орбит", "7 буудал", "Шар хад", "Хөдөө орон нутаг (унаанд)"];

export function ClinicalTrustBand() {
  const [contact, setContact] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (contact.trim()) setJoined(true);
  };

  return (
    <section id="delivery" className="section-block alt" aria-labelledby="delivery-heading">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.6rem",
          }}
        >
          <div
            style={{
              padding: "1.8rem",
              borderRadius: "var(--radius-md)",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-strong)",
              display: "grid",
              gap: "1rem",
            }}
          >
            <div>
              <span className="eyebrow">Хүргэлтийн стандарт &amp; eBarimt</span>
              <h2 id="delivery-heading" className="section-title" style={{ fontSize: "1.45rem" }}>
                Улаанбаатар ба Орон нутгийн хүргэлт
              </h2>
            </div>

            <div style={{ display: "grid", gap: "0.7rem", fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <Truck size={18} color="var(--accent-aqua)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{STORE.deliveryRule}</span>
              </div>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <Clock size={18} color="var(--accent-aqua)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>Өглөө бүрийн 11:30 цагаас өмнө төлбөрийг нэгдсэн журмаар шалгаж хүргэлтэд гаргана.</span>
              </div>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <Mail size={18} color="var(--accent-aqua)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{STORE.ebarimtRule}</span>
              </div>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <Phone size={18} color="var(--accent-vital)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>
                  Яаралтай хүргэлтийн лавлах: <a href={STORE.deliveryPhoneHref}><strong>{STORE.deliveryPhone}</strong></a> · Дэлгүүр: <a href={STORE.phoneHref}><strong>{STORE.phone}</strong></a>
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {ZONES.map((z, idx) => {
                const cls = idx % 4 === 0 ? "clinical" : idx % 4 === 1 ? "mint" : idx % 4 === 2 ? "amber" : "sale";
                return (
                  <span key={z} className={`tag-pill ${cls}`}>
                    <MapPin size={11} style={{ marginRight: "4px" }} /> {z}
                  </span>
                );
              })}
            </div>
          </div>

          <div
            style={{
              padding: "1.8rem",
              borderRadius: "var(--radius-md)",
              background: "var(--bg-lab)",
              color: "var(--ink-light)",
              border: "1px solid var(--border-lab)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1.2rem",
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-ice)" }}>
                Eruulmend Health Club
              </span>
              <h3 className="section-title" style={{ fontSize: "1.45rem" }}>
                Шинэ нийлүүлэлт ба 5% онооны клубт нэгдэх
              </h3>
              <p style={{ margin: "0.7rem 0 0", fontSize: "0.9rem", color: "var(--ink-light-muted)" }}>
                Perspirex Lotion болон Ascensia тестийн тууз шинээр ирмэгц түрүүлж мэдэгдэл авч,
                захиалга бүрээсээ 5% буцаан оноо цуглуулаарай.
              </p>
            </div>

            {joined ? (
              <div style={{ padding: "1.1rem", borderRadius: "10px", background: "rgba(90, 228, 236, 0.14)", border: "1px solid var(--accent-ice)", fontSize: "0.88rem" }}>
                <strong style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--accent-ice)" }}>
                  <CheckCircle2 size={18} /> Бүртгэл баталгаажлаа!
                </strong>
                <span>{contact} — Анхны захиалгын эрхийн код: <strong>ERUUL10</strong></span>
              </div>
            ) : (
              <form onSubmit={handleJoin} style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                <input
                  required
                  className="field-input"
                  style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.08)", borderColor: "var(--border-lab)", color: "var(--ink-light)" }}
                  placeholder="Утасны дугаар эсвэл имэйл..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
                <button type="submit" className="btn btn-cryo">
                  <Sparkles size={15} /> Нэгдэх
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
