import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = "https://eruulmend.zochil.shop";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT_FILE = path.join(ROOT, "data", "catalog.json");

function cleanText(text) {
  if (!text) return "";
  return String(text)
    .normalize("NFKC")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slugify(text) {
  return cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function fetchNextData(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error(`No __NEXT_DATA__ found at ${url}`);
  return JSON.parse(match[1]).props.pageProps;
}

function parseMoney(value) {
  if (value === null || value === undefined || value === "") return null;
  const num = Math.round(Number(value));
  return Number.isFinite(num) && num > 0 ? num : null;
}

function parseImages(rawImages, fallbackImage) {
  const urls = [];
  const add = (u) => {
    if (typeof u === "string" && u.startsWith("https://cdn.zochil.shop/")) {
      urls.push(u);
    }
  };
  if (typeof rawImages === "string" && rawImages.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawImages);
      for (const entry of parsed) add(typeof entry === "string" ? entry : entry?.url);
    } catch {
      // ignore invalid json
    }
  } else if (Array.isArray(rawImages)) {
    for (const entry of rawImages) add(typeof entry === "string" ? entry : entry?.url);
  }
  if (urls.length === 0) add(fallbackImage);
  return [...new Set(urls)];
}

async function run() {
  console.log("Fetching Eruulmend catalog...");
  const page1 = await fetchNextData(`${BASE_URL}/products?page=1`);
  const shop = page1.shop ?? {};
  const rawCategories = Array.isArray(page1.categories) ? page1.categories : [];
  const rawBrands = Array.isArray(page1.brands) ? page1.brands : [];
  const bestsellerIds = new Set(
    (Array.isArray(page1.bestsellerIds) ? page1.bestsellerIds : []).map((id) => Number(id)),
  );
  const totalCount = Number(page1.totalCount || 0);
  const perPage = Math.max(1, (page1.products || []).length);
  const totalPages = Math.min(20, Math.ceil(totalCount / perPage) || 3);

  const productsById = new Map();
  const ingest = (items) => {
    let added = 0;
    for (const p of items || []) {
      if (!p || typeof p.id !== "number") continue;
      if (!productsById.has(p.id)) {
        productsById.set(p.id, p);
        added += 1;
      }
    }
    return added;
  };
  ingest(page1.products);
  console.log(`Page 1/${totalPages}: ${page1.products?.length ?? 0} items`);

  for (let p = 2; p <= totalPages; p += 1) {
    const data = await fetchNextData(`${BASE_URL}/products?page=${p}`);
    const added = ingest(data.products);
    console.log(`Page ${p}/${totalPages}: ${data.products?.length ?? 0} items (${added} new)`);
  }

  const brandById = new Map();
  const brandNames = [];
  for (const b of rawBrands) {
    const name = cleanText(b?.name || b);
    if (!name) continue;
    if (b?.id) brandById.set(b.id, name);
    if (!brandNames.includes(name)) brandNames.push(name);
  }
  const sortedBrandTokens = [...brandNames].sort((a, b) => b.length - a.length);

  const categories = rawCategories
    .filter((c) => c && c.status !== "disabled")
    .map((c) => ({
      id: c.id,
      name: cleanText(c.name),
      slug: `cat-${c.id}`,
      image:
        typeof c.image === "string" && c.image.startsWith("https://cdn.zochil.shop/")
          ? c.image
          : null,
      count: 0,
    }));
  const catMap = new Map(categories.map((c) => [c.id, c]));

  const nowMs = Date.now();
  const products = [];
  const brandCounts = new Map();

  for (const raw of productsById.values()) {
    if (raw.status && raw.status !== "enabled") continue;
    const price = parseMoney(raw.price);
    if (!price) continue;
    const images = parseImages(raw.images, raw.image);
    if (images.length === 0) continue;

    const directSale = parseMoney(raw.sale_price);
    const campaignSale = parseMoney(raw.sale_campaign_price);
    const cStart = raw.sale_start_at ? Date.parse(raw.sale_start_at) : null;
    const cEnd = raw.sale_expire_at ? Date.parse(raw.sale_expire_at) : null;
    const campaignActive =
      campaignSale &&
      campaignSale < price &&
      (!cStart || nowMs >= cStart) &&
      (!cEnd || nowMs <= cEnd);
    const activeSale =
      directSale && directSale < price ? directSale : campaignActive ? campaignSale : null;

    const stock =
      typeof raw.total_stock === "number"
        ? Math.max(0, raw.total_stock)
        : typeof raw.stock === "number"
          ? Math.max(0, raw.stock)
          : 0;

    const catIds = [
      ...new Set(
        [
          ...(Array.isArray(raw.category_ids) ? raw.category_ids : []),
          ...(Array.isArray(raw.categories) ? raw.categories : []),
          raw.category_id,
        ].filter((id) => typeof id === "number"),
      ),
    ];
    const primaryCat = catIds.map((id) => catMap.get(id)).find(Boolean) ?? null;
    for (const id of catIds) {
      const c = catMap.get(id);
      if (c) c.count += 1;
    }

    const cleanName = cleanText(raw.name);
    let brand = (raw.brand_id && brandById.get(raw.brand_id)) || null;
    if (!brand) {
      const upper = cleanName.toUpperCase();
      brand =
        sortedBrandTokens.find((b) => upper.includes(b.toUpperCase())) || "Eruulmend";
    }
    brandCounts.set(brand, (brandCounts.get(brand) || 0) + 1);

    const options = Array.isArray(raw.all_options)
      ? raw.all_options
          .filter((o) => o && o.title && Array.isArray(o.values) && o.values.length > 0)
          .map((o) => ({
            title: cleanText(o.title),
            values: o.values.map((v) => cleanText(v)).filter(Boolean),
          }))
      : [];

    products.push({
      id: raw.id,
      slug: `${raw.id}-${slugify(cleanName).slice(0, 60)}`,
      name: cleanName,
      sku: cleanText(raw.sku) || `EM-${raw.id}`,
      brand,
      price,
      salePrice: activeSale,
      stock,
      hasInventory: Boolean(raw.has_inventory),
      inStock: !raw.has_inventory || stock > 0,
      categoryId: primaryCat?.id ?? null,
      categoryName: primaryCat?.name ?? "Эрүүл мэнд",
      categoryIds: catIds,
      shortDescription: cleanText(raw.short_description),
      images: images.slice(0, 6),
      options,
      featured: Boolean(raw.featured),
      bestseller: bestsellerIds.has(raw.id),
      createdAt: raw.created_at ?? null,
    });
  }

  products.sort(
    (a, b) =>
      Number(b.inStock) - Number(a.inStock) ||
      Number(b.brand === "Perspirex") - Number(a.brand === "Perspirex") ||
      b.id - a.id,
  );

  const brands = [...brandCounts.entries()]
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const nonEmptyCategories = categories.filter((c) => c.count > 0);
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const inStockProducts = products.filter((p) => p.inStock).length;

  const output = {
    importedAt: new Date().toISOString(),
    source: BASE_URL,
    shop: {
      id: shop.id ?? 26961,
      name: cleanText(shop.name || "Eruulmend"),
      logo: shop.logo || "https://cdn.zochil.shop/5729531f-c95e-4188-9499-e2e146f8dc0b.jpg",
      description: cleanText(shop.description || "Эрүүл мэнд, гоо сайхны бүтээгдэхүүн"),
      phone: cleanText(shop.phone || "72007208"),
      email: cleanText(shop.email || "marketing.doctortun@gmail.com"),
      facebookUrl: shop.facebook_url || "https://www.facebook.com/perspirexmongolia",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/perspirexmongolia/",
      deliveryRule: cleanText(shop.delivery_rule || ""),
      paymentRule: cleanText(shop.payment_rule || ""),
    },
    stats: {
      totalProducts: products.length,
      inStockProducts,
      outOfStockProducts: products.length - inStockProducts,
      totalStockUnits,
      onSaleProducts: products.filter((p) => p.salePrice !== null).length,
      brandCount: brands.length,
      categoryCount: nonEmptyCategories.length,
    },
    categories: nonEmptyCategories,
    brands,
    products,
  };

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log("Imported Eruulmend catalog:", JSON.stringify(output.stats));
  console.log("Categories:", nonEmptyCategories.map((c) => `${c.name}(${c.count})`).join(", "));
  console.log("Brands:", brands.map((b) => `${b.name}(${b.count})`).join(", "));
  console.log("Perspirex products:", products.filter((p) => p.brand === "Perspirex").map((p) => `${p.id}:${p.name}[stock=${p.stock}]`).join(" | "));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
