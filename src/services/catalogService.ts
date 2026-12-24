import { SEED_CATEGORIES, SEED_PRODUCTS } from '@/data/catalog';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { Category, Database, Product } from '@/types/database';

type DbProduct = Database['public']['Tables']['products']['Row'];
type DbCategory = Database['public']['Tables']['categories']['Row'];

function mapCategory(row: DbCategory): Category {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
  };
}

function mapProduct(row: DbProduct): Product {
  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    series: row.series,
    categorySlug: row.category_slug,
    categoryName: row.category_name,
    shortDescription: row.short_description,
    description: row.description,
    applications: Array.isArray(row.applications) ? row.applications : [],
    features: Array.isArray(row.features) ? row.features : [],
    priceUzs: Number(row.price_uzs),
    oldPriceUzs: row.old_price_uzs ? Number(row.old_price_uzs) : undefined,
    inStock: row.in_stock,
    stockQty: row.stock_qty,
    isFeatured: row.is_featured,
    isNew: row.is_new,
    badge: row.badge ?? undefined,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    imageUrl: row.image_url,
    gallery: Array.isArray(row.gallery) && row.gallery.length > 0 ? row.gallery : [row.image_url],
    specs: row.specs,
    certifications: Array.isArray(row.certifications) ? row.certifications : [],
    createdAt: row.created_at,
  };
}

export async function fetchCategories(): Promise<Category[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map(mapCategory);
      }
    } catch {
      // Fallback to local seed catalog
    }
  }
  return SEED_CATEGORIES;
}

const PRODUCTS_STORAGE_KEY = 'airfan_products_v1';
const PRODUCTS_STORAGE_KEY = 'airfan_products_v2';

function readLocalProducts(): Product[] | null {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as Product[]) : null;
  } catch {
    return null;
  }
}

export async function fetchProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('is_featured', { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map(mapProduct);
      }
    } catch {
      // Fallback to local catalog
    }
  }
  return readLocalProducts() ?? SEED_PRODUCTS;
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (!error && data) {
        return mapProduct(data);
      }
    } catch {
      // Fallback to local catalog
    }
  }
  const source = readLocalProducts() ?? SEED_PRODUCTS;
  return source.find((item) => item.slug === slug) ?? null;
}

export function getRelatedProducts(product: Product, allProducts: Product[] = SEED_PRODUCTS): Product[] {
  const sameCategory = allProducts.filter(
    (item) => item.categorySlug === product.categorySlug && item.id !== product.id
  );
  const others = allProducts.filter(
    (item) => item.categorySlug !== product.categorySlug && item.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, 4);
}

