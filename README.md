# Eruulmend (Perspirex Mongolia) — Nordic Clinical 3D Storefront

Next.js 16 App Router + Framer Motion дээр бүтээсэн **Eruulmend** (`eruulmend.zochil.shop`, **Perspirex Mongolia**) онлайн дэлгүүрийн демо хувилбар.

## Байгууллагын мэдээлэл
- **Брэнд:** Eruulmend (Данийн Perspirex албан ёсны дистрибьютор + Ascensia, Healfast, Erbagil, Curble Chair, Fuji Mizuha, Carmencita)
- **Утас:** `7200-7208` | **Яаралтай хүргэлт:** `9509-9628` | **Имэйл:** `marketing.doctortun@gmail.com`
- **Сошиал:** [Facebook](https://www.facebook.com/perspirexmongolia) · [Instagram](https://www.instagram.com/perspirexmongolia/)

## Дизайн ба хуудасны бүтэц (`[1.1]`)
- **Өнгө төрх:** Perspirex-ийн дусал-цэнхэр & Eruulmend зүрхний улаан логоноос гаргасан **Nordic Glacier Sea-Glass Teal (`#b9d9db`) / Deep Fjord Cryo-Lab (`#051218`)** өдрийн/шөнийн хос систем (орон нутгийн цагаар автоматаар + гар товчлуур).
- `app/page.tsx` — **3D Clinical Flagship**:
  - `CryoHero3D` — 60fps Perspirex concentric ripple canvas + хулгана дагах 3D клиникийн тавцан (`Strong / Original / Comfort / Instara 21-Day CGM` шууд сэлгэх)
  - `SolutionsHub` — `layoutId` морфинг табтай эрүүл мэндийн шийдлүүд + Quick-View
  - `PerspirexMatcher` — Хөлрөх хэсэг ба эрчимд тохирох Perspirex сонгох 15 секундын тест + шөнийн түрхэх заавар
  - `ClinicalTrustBand` & `ClinicalAdvisor` — УБ хүргэлтийн бүс (`Нисэх · Орбит · 7 буудал · Шар хад`), `90,000₮+` үнэгүй хүргэлт, имэйлээр eBarimt, хөвөгч зөвлөх
- `app/catalog/page.tsx` — Бүх `44` бүтээгдэхүүний шүүлтүүртэй каталог
- `app/products/[id]/page.tsx` — Бүх `44` бүтээгдэхүүний статик pre-render дэлгэрэнгүй хуудас

## Каталог импорт (`[1.2]`)
```bash
npm run catalog:import
```
- Импортын эх сурвалж: `https://eruulmend.zochil.shop/products?page=1..2`
- Нийт: **44** бүтээгдэхүүн (**40** бэлэн, **4** түр дууссан), **484 ш** бодит үлдэгдэл, **8** хямдралтай, **8** ангилал, **9** брэнд.

## Гарын авлагууд
- `[1.3]` QPay болон eBarimt: [docs/qpay-ebarimt.md](docs/qpay-ebarimt.md)
- `[1.4]` Хүргэлт ба захиалгын мэдэгдэл: [docs/delivery-notifications.md](docs/delivery-notifications.md)
- `[1.5]` Туршилтын захиалга ба домэйн нээлт: [docs/launch-test-order.md](docs/launch-test-order.md)
