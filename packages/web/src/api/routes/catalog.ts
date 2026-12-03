import { base } from "../__core/app";
import { listAll, readSettings } from "../lib/content";

// Public, read-only site content. Only active rows are returned.
export const catalog = {
  site: base.handler(async () => {
    const [settings, all] = await Promise.all([readSettings(), listAll()]);
    return {
      settings,
      categories: all.categories.filter((c) => c.active),
      products: all.products.filter((p) => p.active),
      promotions: all.promotions.filter((p) => p.active),
    };
  }),
};
