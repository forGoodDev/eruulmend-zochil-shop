import rawCatalog from "@/data/catalog.json";

export interface ProductOption {
  title: string;
  values: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  price: number;
  salePrice: number | null;
  stock: number;
  hasInventory: boolean;
  inStock: boolean;
  categoryId: number | null;
  categoryName: string;
  categoryIds: number[];
  shortDescription: string;
  images: string[];
  options: ProductOption[];
  featured: boolean;
  bestseller: boolean;
  createdAt: string | null;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  image?: string | null;
  count: number;
}

export interface BrandItem {
  name: string;
  slug: string;
  count: number;
}

export interface CatalogStats {
  totalProducts: number;
  inStockProducts: number;
  outOfStockProducts: number;
  totalStockUnits: number;
  onSaleProducts: number;
  brandCount: number;
  categoryCount: number;
}

interface CatalogData {
  importedAt: string;
  source: string;
  stats: CatalogStats;
  categories: CategoryItem[];
  brands: BrandItem[];
  products: Product[];
}

const catalog = rawCatalog as CatalogData;

export const CATALOG_STATS: CatalogStats = catalog.stats;
export const CATEGORIES: CategoryItem[] = catalog.categories;
export const BRANDS: BrandItem[] = catalog.brands;
export const PRODUCTS: Product[] = catalog.products;

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.inStock &&
      (p.categoryId === product.categoryId || p.brand === product.brand),
  ).slice(0, limit);
}
