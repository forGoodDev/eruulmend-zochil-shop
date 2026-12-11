import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, Phone, Truck } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATEGORIES } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "0.95rem" }}>
              <span className="brand-crest">
                <Image src={STORE.logo} alt="Eruulmend лого" width={46} height={46} style={{ objectFit: "cover" }} />
              </span>
              <div>
                <strong className="display-font" style={{ fontSize: "1.35rem", letterSpacing: "0.08em" }}>ERUULMEND</strong>
                <div style={{ fontSize: "0.66rem", letterSpacing: "0.18em", color: "var(--accent-ice)" }}>PERSPIREX MONGOLIA</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-light-muted)", maxWidth: "36ch" }}>
              {STORE.taglineMn}
            </p>
          </div>

          <div>
            <h3 className="footer-title">Ангилал</h3>
            <ul className="footer-list">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={`/catalog?category=${c.id}`}>{c.name} ({c.count})</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Хүргэлт &amp; Баримт</h3>
            <ul className="footer-list">
              <li>{STORE.deliveryRule}</li>
              <li>{STORE.ebarimtRule}</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Холбоо барих</h3>
            <ul className="footer-list">
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Phone size={15} color="var(--accent-ice)" />
                <a href={STORE.phoneHref}>Захиалга: {STORE.phone}</a>
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Truck size={15} color="var(--accent-ice)" />
                <a href={STORE.deliveryPhoneHref}>Хүргэлт: {STORE.deliveryPhone}</a>
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Mail size={15} color="var(--accent-ice)" />
                <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
              </li>
              <li style={{ display: "flex", gap: "1rem", paddingTop: "0.4rem" }}>
                <a href={STORE.instagram} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-ice)" }}>
                  Instagram <ExternalLink size={13} />
                </a>
                <a href={STORE.facebook} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-ice)" }}>
                  Facebook <ExternalLink size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Eruulmend · Official Perspirex Mongolia</span>
          <span>90,000₮+ УБ Үнэгүй Хүргэлт · eBarimt Имэйлээр</span>
        </div>
      </div>
    </footer>
  );
}
