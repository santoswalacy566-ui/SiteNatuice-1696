import { z } from "zod";
import { eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { admin as adminProc } from "../middleware/auth";
import { db } from "../database";
import * as schema from "../database/schema";
import { listAll, readSettings, writeSettings } from "../lib/content";
import { publicUrl, s3 } from "../lib/s3";

const id = () => crypto.randomUUID();

const categoryInput = z.object({
  id: z.string().optional(),
  name: z.string().min(1).max(80),
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/),
  sortOrder: z.number().int().default(0),
  active: z.boolean().default(true),
});

const productInput = z.object({
  id: z.string().optional(),
  categoryId: z.string().min(1),
  name: z.string().min(1).max(120),
  description: z.string().max(1000).default(""),
  details: z.string().max(4000).default(""),
  tags: z.string().max(300).default(""),
  price: z.string().max(40).nullable().default(null),
  imageUrl: z.string().max(500).nullable().default(null),
  active: z.boolean().default(true),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

const promotionInput = z.object({
  id: z.string().optional(),
  title: z.string().min(1).max(120),
  description: z.string().max(500).default(""),
  active: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

const SETTINGS_SECTIONS = [
  "theme", "brand", "hero", "highlights", "history", "rating", "store",
  "specialLines", "selfService", "pages",
] as const;

export const admin = {
  me: adminProc.handler(() => ({ isAdmin: true })),

  list: adminProc.handler(async () => {
    const [all, settings] = await Promise.all([listAll(), readSettings()]);
    return { ...all, settings };
  }),

  saveSettings: adminProc
    .input(z.object({ section: z.enum(SETTINGS_SECTIONS), value: z.any() }))
    .handler(async ({ input }) => {
      const current = await readSettings();
      const next = { ...current, [input.section]: input.value };
      await writeSettings(next as typeof current);
      return { ok: true };
    }),

  saveCategory: adminProc.input(categoryInput).handler(async ({ input }) => {
    const { id: rowId, ...values } = input;
    if (rowId) {
      await db.update(schema.categories).set(values).where(eq(schema.categories.id, rowId));
      return { id: rowId };
    }
    const newId = id();
    await db.insert(schema.categories).values({ id: newId, ...values });
    return { id: newId };
  }),

  deleteCategory: adminProc
    .input(z.object({ id: z.string() }))
    .handler(async ({ input }) => {
      const linked = await db
        .select({ id: schema.products.id })
        .from(schema.products)
        .where(eq(schema.products.categoryId, input.id));
      if (linked.length > 0) {
        throw new ORPCError("BAD_REQUEST", {
          message: "Remova ou mova os produtos desta categoria antes de excluí-la.",
        });
      }
      await db.delete(schema.categories).where(eq(schema.categories.id, input.id));
      return { ok: true };
    }),

  saveProduct: adminProc.input(productInput).handler(async ({ input }) => {
    const { id: rowId, ...values } = input;
    if (rowId) {
      await db.update(schema.products).set(values).where(eq(schema.products.id, rowId));
      return { id: rowId };
    }
    const newId = id();
    await db.insert(schema.products).values({ id: newId, ...values });
    return { id: newId };
  }),

  deleteProduct: adminProc
    .input(z.object({ id: z.string() }))
    .handler(async ({ input }) => {
      await db.delete(schema.products).where(eq(schema.products.id, input.id));
      return { ok: true };
    }),

  savePromotion: adminProc.input(promotionInput).handler(async ({ input }) => {
    const { id: rowId, ...values } = input;
    if (rowId) {
      await db.update(schema.promotions).set(values).where(eq(schema.promotions.id, rowId));
      return { id: rowId };
    }
    const newId = id();
    await db.insert(schema.promotions).values({ id: newId, ...values });
    return { id: newId };
  }),

  deletePromotion: adminProc
    .input(z.object({ id: z.string() }))
    .handler(async ({ input }) => {
      await db.delete(schema.promotions).where(eq(schema.promotions.id, input.id));
      return { ok: true };
    }),

  presignUpload: adminProc
    .input(z.object({
      filename: z.string().max(200),
      contentType: z.enum(["image/png", "image/jpeg", "image/webp", "image/gif"]),
    }))
    .handler(async ({ input }) => {
      const safe = input.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const key = `site/${crypto.randomUUID()}-${safe}`;
      const url = await getSignedUrl(
        s3,
        new PutObjectCommand({
          Bucket: process.env.S3_BUCKET,
          Key: key,
          ContentType: input.contentType,
          ACL: "public-read",
        }),
        { expiresIn: 600, signableHeaders: new Set(["x-amz-acl"]) },
      );
      return { url, publicUrl: publicUrl(key) };
    }),
};
