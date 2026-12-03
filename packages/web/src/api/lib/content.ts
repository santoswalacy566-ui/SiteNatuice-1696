import { eq, asc } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { defaultSettings, seedCategories, seedProducts, type SiteSettings } from "./defaults";

let seeded = false;

/** Inserts default categories/products/settings the first time the database is read. */
export async function ensureSeed() {
  if (seeded) return;
  const cats = await db.select({ id: schema.categories.id }).from(schema.categories).limit(1);
  if (cats.length === 0) {
    await db.insert(schema.categories).values(
      seedCategories.map((c) => ({ ...c, active: true })),
    );
    await db.insert(schema.products).values(seedProducts);
  }
  const settings = await db.select().from(schema.siteSettings).limit(1);
  if (settings.length === 0) {
    await db.insert(schema.siteSettings).values({
      id: "main",
      data: JSON.stringify(defaultSettings),
      updatedAt: new Date(),
    });
  }
  seeded = true;
}

export async function readSettings(): Promise<SiteSettings> {
  await ensureSeed();
  const [row] = await db.select().from(schema.siteSettings).where(eq(schema.siteSettings.id, "main"));
  const stored = row ? (JSON.parse(row.data) as Partial<SiteSettings>) : {};
  return { ...defaultSettings, ...stored } as SiteSettings;
}

export async function writeSettings(next: SiteSettings) {
  await db
    .update(schema.siteSettings)
    .set({ data: JSON.stringify(next), updatedAt: new Date() })
    .where(eq(schema.siteSettings.id, "main"));
}

export async function listAll() {
  await ensureSeed();
  const [categories, products, promotions] = await Promise.all([
    db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder)),
    db.select().from(schema.products).orderBy(asc(schema.products.sortOrder)),
    db.select().from(schema.promotions).orderBy(asc(schema.promotions.sortOrder)),
  ]);
  return { categories, products, promotions };
}
