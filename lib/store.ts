export const STORE = {
  id: 26961,
  name: "Eruulmend",
  subtitle: "Perspirex Mongolia · Clinical Health & Care",
  taglineMn:
    "Данийн Perspirex, Швейцарь·Итали·Японы клиникийн баталгаат эрүүл мэнд, арьс арчилгааны цогц дэлгүүр.",
  logo: "https://cdn.zochil.shop/5729531f-c95e-4188-9499-e2e146f8dc0b.jpg",
  phone: "7200-7208",
  phoneHref: "tel:+97672007208",
  deliveryPhone: "9509-9628",
  deliveryPhoneHref: "tel:+97695099628",
  email: "marketing.doctortun@gmail.com",
  facebook: "https://www.facebook.com/perspirexmongolia",
  instagram: "https://www.instagram.com/perspirexmongolia/",
  website: "https://eruulmend.zochil.shop",
  deliveryFee: 6500,
  freeDeliveryThreshold: 90000,
  deliveryZones: "Нисэх, Орбит, 7 буудал, Шар хад хүртэл + Орон нутгийн унаанд тавина",
  deliveryRule:
    "90,000₮-өөс дээш захиалга Улаанбаатар хотод ҮНЭГҮЙ (доош бол 6,500₮). Өглөө 11:30-с өмнө баталгаажсан захиалгыг нэгдсэн журмаар хүргэлтэд гаргаж 24–48 цагт хүргэнэ.",
  ebarimtRule:
    "Бараагаа хүлээн авсны дараа захиалагчийн имэйл хаяг руу eBarimt цахим баримт илгээгдэнэ.",
} as const;

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getDiscountPercent(price: number, salePrice: number | null): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function getEffectivePrice(price: number, salePrice: number | null): number {
  return salePrice && salePrice < price ? salePrice : price;
}

export function getStockBadge(stock: number, hasInventory: boolean): {
  label: string;
  tone: "ok" | "low" | "out";
} {
  if (!hasInventory) return { label: "Бэлэн байгаа", tone: "ok" };
  if (stock <= 0) return { label: "Түр дууссан", tone: "out" };
  if (stock <= 5) return { label: `Цөөн · ${stock} ш`, tone: "low" };
  return { label: `Бэлэн · ${stock} ш`, tone: "ok" };
}
