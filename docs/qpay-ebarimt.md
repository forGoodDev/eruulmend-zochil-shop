# [1.3] Connect QPay and eBarimt — Eruulmend (Perspirex Mongolia)

> **Төлөв:** `manual` — erxes 3.0 админ холболт болон QPay/eBarimt-ийн амьд merchant эрх байхгүй тул админаар гараар тохируулна. Storefront дээрх checkout нь тодорхой тэмдэглэсэн **DEMO / СИМУЛЯЦИ** горим юм.

## 1. QPay төлбөрийн суваг холбох
1. erxes 3.0 админд **Settings → Payments → Payment Methods → QPay** хэсэгт Eruulmend-ийн QPay v2 merchant `Username`, `Password`, `Invoice Code` болон webhook URL-ийг оруулж шалгана.
2. Хуучин дансаар шилжүүлэхэд захиалгын төлөв гараар шалгадаг байсан хүндрэлийг QPay webhook-ээр **автомат баталгаажуулалт** болгон шинэчилнэ.

## 2. eBarimt холболт (Имэйл илгээлт)
1. **eBarimt → POS in eBarimt config** дээр Eruulmend / Doctor Tun-ийн PosAPI 3.0 болон НӨАТ-ын бүртгэлийг холбоно.
2. **eBarimt → Stage in eBarimt config** дээр захиалга **Хүргэгдсэн (Delivered)** эсвэл **Төлбөр баталгаажсан (Paid)** төлөвт шилжихэд баримт автоматаар үүсэж захиалагчийн имэйл рүү илгээгдэхээр тохируулна.
