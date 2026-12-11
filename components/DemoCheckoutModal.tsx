"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, QrCode, Receipt, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, STORE } from "@/lib/store";

type ShipZone = "ub" | "rural";
type ReceiptType = "individual" | "organization";

interface DemoOrder {
  code: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  receiptType: ReceiptType;
  orgReg: string;
  total: number;
  points: number;
}

export function DemoCheckoutModal() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    kitDiscount,
    clubPointsEarned,
    checkoutOpen,
    setCheckoutOpen,
    clearCart,
  } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [zone, setZone] = useState<ShipZone>("ub");
  const [address, setAddress] = useState("");
  const [receiptType, setReceiptType] = useState<ReceiptType>("individual");
  const [orgReg, setOrgReg] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);

  const net = Math.max(0, cartSubtotal - kitDiscount);
  const shipFee = net >= STORE.freeDeliveryThreshold ? 0 : STORE.deliveryFee;
  const total = net + shipFee;

  const close = () => {
    setCheckoutOpen(false);
    setOrder(null);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const seed = (total + cartCount * 61 + phone.replace(/\D/g, "").length * 23) % 8999;
    setOrder({
      code: `EM-DEMO-${1000 + seed}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: zone === "rural" ? `Орон нутаг унаанд: ${address.trim()}` : `УБ: ${address.trim()}`,
      receiptType,
      orgReg: orgReg.trim(),
      total,
      points: clubPointsEarned,
    });
    clearCart();
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          className="overlay-backdrop centered"
          role="dialog"
          aria-modal="true"
          aria-label="Туршилтын захиалга"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.1rem 1.4rem", background: "var(--bg-lab)", color: "var(--ink-light)", borderBottom: "1px solid var(--border-lab)" }}>
              <div>
                <small style={{ display: "block", fontSize: "0.66rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent-ice)" }}>
                  DEMO / СИМУЛЯЦИ · Бодит төлбөр татагдахгүй
                </small>
                <strong className="display-font" style={{ fontSize: "1.3rem" }}>Eruulmend — Захиалга шалгах</strong>
              </div>
              <button type="button" onClick={close} className="glass-pill" style={{ height: "34px", padding: "0 0.55rem" }} aria-label="Хаах"><X size={16} /></button>
            </div>

            <div style={{ padding: "1.35rem" }}>
              {order ? (
                <div style={{ display: "grid", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", padding: "1rem", background: "var(--bg-elevated)", borderRadius: "10px" }}>
                    <CheckCircle2 size={28} color="var(--status-ok)" />
                    <div>
                      <strong style={{ display: "block" }}>Туршилтын захиалга үүслээ: {order.code}</strong>
                      <span style={{ fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
                        QPay / eBarimt имэйл илгээлтийн урьдчилсан демо.
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.86rem", padding: "1rem", background: "var(--bg-canvas)", borderRadius: "10px" }}>
                    <div>Захиалагч: <strong>{order.name} ({order.phone})</strong></div>
                    <div>eBarimt имэйл: <strong>{order.email}</strong></div>
                    <div>Хүргэлт: <strong>{order.address}</strong></div>
                    <div>eBarimt төрөл: <strong>{order.receiptType === "organization" ? `Байгууллага (${order.orgReg || "РД"})` : "Хувь хүн"}</strong></div>
                    <div>Нийт дүн: <strong>{formatMnt(order.total)}</strong></div>
                    <div>Club оноо: <strong style={{ color: "var(--accent-aqua)" }}>+{formatMnt(order.points)}</strong></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", fontSize: "0.8rem" }}>
                    <div style={{ padding: "0.9rem", background: "var(--bg-lab)", color: "var(--ink-light)", borderRadius: "10px", textAlign: "center" }}>
                      <QrCode size={36} color="var(--accent-ice)" style={{ margin: "0 auto 0.35rem" }} />
                      <strong>QPay QR (Демо)</strong>
                    </div>
                    <div style={{ padding: "0.9rem", background: "var(--bg-lab)", color: "var(--ink-light)", borderRadius: "10px", textAlign: "center" }}>
                      <Receipt size={36} color="var(--accent-ice)" style={{ margin: "0 auto 0.35rem" }} />
                      <strong>eBarimt → {order.email}</strong>
                    </div>
                  </div>
                  <button type="button" className="btn btn-lab" onClick={close}>Дэлгүүр рүү буцах</button>
                </div>
              ) : cart.length === 0 ? (
                <p style={{ margin: 0 }}>Сагсанд бүтээгдэхүүн нэмсний дараа захиалга үүсгэнэ үү.</p>
              ) : (
                <form onSubmit={submit} style={{ display: "grid", gap: "0.9rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.55rem" }}>
                    <button type="button" className={`filter-chip${zone === "ub" ? " active" : ""}`} onClick={() => setZone("ub")}>
                      <Truck size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> УБ (Нисэх·Орбит·7 буудал·Шар хад)
                    </button>
                    <button type="button" className={`filter-chip${zone === "rural" ? " active" : ""}`} onClick={() => setZone("rural")}>
                      Орон нутгийн унаанд
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
                    <input required className="field-input" placeholder="Таны нэр *" value={name} onChange={(e) => setName(e.target.value)} />
                    <input required className="field-input" placeholder="Утасны дугаар *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>

                  <input required type="email" className="field-input" placeholder="eBarimt хүлээн авах имэйл хаяг *" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <input required className="field-input" placeholder={zone === "rural" ? "Аймаг, сум, унааны чиглэл *" : "Дүүрэг, хороо, байр, орц, тоот *"} value={address} onChange={(e) => setAddress(e.target.value)} />

                  <div style={{ display: "flex", gap: "0.55rem", alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>eBarimt:</span>
                    <button type="button" className={`filter-chip${receiptType === "individual" ? " active" : ""}`} onClick={() => setReceiptType("individual")}>Хувь хүн</button>
                    <button type="button" className={`filter-chip${receiptType === "organization" ? " active" : ""}`} onClick={() => setReceiptType("organization")}>Байгууллага</button>
                  </div>
                  {receiptType === "organization" && (
                    <input className="field-input" placeholder="Байгууллагын регистрийн дугаар" value={orgReg} onChange={(e) => setOrgReg(e.target.value)} />
                  )}

                  <div style={{ padding: "0.9rem 1rem", background: "var(--bg-elevated)", borderRadius: "10px", display: "grid", gap: "0.35rem", fontSize: "0.86rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Бараа ({cartCount} ш)</span>
                      <span>{formatMnt(cartSubtotal)}</span>
                    </div>
                    {kitDiscount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--status-ok)", fontWeight: 700 }}>
                        <span>Багцын хөнгөлөлт</span>
                        <span>-{formatMnt(kitDiscount)}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Хүргэлт (90,000₮+ үнэгүй)</span>
                      <span>{shipFee === 0 ? "Үнэгүй" : formatMnt(shipFee)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.04rem", paddingTop: "0.35rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <span>Нийт дүн (Демо)</span>
                      <span>{formatMnt(total)}</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-lab" style={{ width: "100%" }}>
                    Туршилтын захиалга үүсгэх (QPay / eBarimt Демо)
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
