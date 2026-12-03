export type Category = { id: string; name: string; slug: string; sortOrder: number; active: boolean };
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  details: string;
  tags: string;
  price: string | null;
  imageUrl: string | null;
  active: boolean;
  featured: boolean;
  sortOrder: number;
};
export type Promotion = { id: string; title: string; description: string; active: boolean; sortOrder: number };
