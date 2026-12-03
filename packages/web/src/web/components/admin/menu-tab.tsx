import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Card, Field, TextInput, TextArea, Toggle, ImageUpload, SaveButton } from "./ui";
import type { Category, Product } from "../../types";

type Props = {
  categories: Category[];
  products: Product[];
  saving: boolean;
  onSaveCategory: (c: Partial<Category> & { name: string; slug: string }) => Promise<unknown>;
  onDeleteCategory: (id: string) => Promise<unknown>;
  onSaveProduct: (p: Partial<Product> & { categoryId: string; name: string }) => Promise<unknown>;
  onDeleteProduct: (id: string) => Promise<unknown>;
};

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const emptyProduct = (categoryId: string): Product => ({
  id: "", categoryId, name: "", description: "", details: "", tags: "", price: null,
  imageUrl: null, active: true, featured: false, sortOrder: 0,
});

export function MenuTab({ categories, products, saving, onSaveCategory, onDeleteCategory, onSaveProduct, onDeleteProduct }: Props) {
  const [cat, setCat] = useState<{ id?: string; name: string; slug: string; sortOrder: number; active: boolean }>({
    name: "", slug: "", sortOrder: categories.length + 1, active: true,
  });
  const [filter, setFilter] = useState<string>("all");
  const [prod, setProd] = useState<Product | null>(null);

  const sortedCats = categories.slice().sort((a, b) => a.sortOrder - b.sortOrder);
  const list = products
    .filter((p) => filter === "all" || p.categoryId === filter)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="grid gap-6 min-w-0">
      <div className="grid gap-6 lg:grid-cols-2 min-w-0">
        <Card title={cat.id ? "Editar categoria" : "Nova categoria"}>
          <div className="grid gap-4">
            <Field label="Nome">
              <TextInput value={cat.name} onChange={(e) => setCat({ ...cat, name: e.target.value, slug: cat.id ? cat.slug : slugify(e.target.value) })} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Identificador (slug)"><TextInput value={cat.slug} onChange={(e) => setCat({ ...cat, slug: slugify(e.target.value) })} /></Field>
              <Field label="Ordem"><TextInput type="number" value={cat.sortOrder} onChange={(e) => setCat({ ...cat, sortOrder: Number(e.target.value) || 0 })} /></Field>
            </div>
            <Toggle label="Ativa" checked={cat.active} onChange={(v) => setCat({ ...cat, active: v })} />
            <div className="flex gap-3">
              <SaveButton pending={saving} label={cat.id ? "Salvar categoria" : "Adicionar categoria"} onClick={async () => {
                if (!cat.name.trim()) return;
                await onSaveCategory(cat);
                setCat({ name: "", slug: "", sortOrder: categories.length + 2, active: true });
              }} />
              {cat.id && <button className="text-sm font-bold text-white/60" onClick={() => setCat({ name: "", slug: "", sortOrder: categories.length + 1, active: true })}>Cancelar</button>}
            </div>
          </div>
        </Card>

        <Card title="Categorias">
          <ul className="grid gap-2">
            {sortedCats.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl bg-black/30 border border-white/10 px-4 py-3">
                <span className="font-bold">{c.name} <span className="text-xs text-white/40">#{c.sortOrder}{!c.active && " · inativa"}</span></span>
                <span className="flex gap-3">
                  <button aria-label="Editar categoria" onClick={() => setCat({ ...c })} className="text-white/60 hover:text-white"><Pencil size={17} /></button>
                  <button aria-label="Excluir categoria" onClick={() => confirm(`Excluir a categoria "${c.name}"?`) && onDeleteCategory(c.id)} className="text-white/60 hover:text-red"><Trash2 size={17} /></button>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card
        title="Produtos"
        action={
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full bg-black/30 border border-white/10 px-4 py-2 text-sm">
              <option value="all">Todas as categorias</option>
              {sortedCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button
              disabled={categories.length === 0}
              onClick={() => setProd(emptyProduct(filter !== "all" ? filter : sortedCats[0]?.id ?? ""))}
              className="btn-gold rounded-full px-4 py-2 text-sm font-extrabold inline-flex items-center gap-1 disabled:opacity-50"
            >
              <Plus size={16} /> Novo produto
            </button>
          </div>
        }
      >
        {prod && (
          <ProductForm
            key={prod.id || "new"}
            product={prod}
            categories={sortedCats}
            saving={saving}
            onCancel={() => setProd(null)}
            onSave={async (values) => {
              await onSaveProduct({ ...values, id: prod.id || undefined });
              setProd(null);
            }}
          />
        )}

        {list.length === 0 && <p className="text-sm text-white/50 mt-4">Nenhum produto nesta categoria.</p>}
        <ul className="grid grid-cols-1 min-w-0 gap-3 mt-4">
          {list.map((p) => (
            <li key={p.id} className="flex min-w-0 items-center gap-4 rounded-xl bg-black/30 border border-white/10 p-3">
              <div className="h-14 w-14 shrink-0 rounded-lg bg-black/40 overflow-hidden flex items-center justify-center">
                {p.imageUrl ? <img src={p.imageUrl} alt="" className="h-full w-full object-contain" /> : <span className="text-[10px] text-white/40">sem foto</span>}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold truncate">
                  {p.name}
                  {p.featured && <span className="ml-2 text-[10px] uppercase tracking-wider text-accent">destaque</span>}
                  {!p.active && <span className="ml-2 text-xs text-white/40">(oculto)</span>}
                </div>
                <div className="text-sm text-white/60 truncate">
                  {categories.find((c) => c.id === p.categoryId)?.name ?? "—"} · {p.price ? p.price : "Consulte"}
                </div>
              </div>
              <button aria-label="Editar produto" onClick={() => setProd({ ...p })} className="text-white/60 hover:text-white"><Pencil size={17} /></button>
              <button aria-label="Excluir produto" onClick={() => confirm(`Excluir o produto "${p.name}"?`) && onDeleteProduct(p.id)} className="text-white/60 hover:text-red"><Trash2 size={17} /></button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function ProductForm({
  product, categories, saving, onSave, onCancel,
}: {
  product: Product;
  categories: Category[];
  saving: boolean;
  onSave: (v: Omit<Product, "id">) => Promise<unknown>;
  onCancel: () => void;
}) {
  const [v, setV] = useState<Product>(product);
  const set = <K extends keyof Product>(k: K, val: Product[K]) => setV({ ...v, [k]: val });

  return (
    <div className="rounded-2xl border border-accent/40 bg-black/30 p-5 grid gap-4">
      <h4 className="font-extrabold">{product.id ? "Editar produto" : "Novo produto"}</h4>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Nome"><TextInput value={v.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Categoria">
          <select value={v.categoryId} onChange={(e) => set("categoryId", e.target.value)} className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 text-sm">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field label="Preço" hint="Deixe vazio para exibir “Consulte”.">
          <TextInput value={v.price ?? ""} placeholder="Ex.: R$ 12,00" onChange={(e) => set("price", e.target.value.trim() || null)} />
        </Field>
        <Field label="Ordem"><TextInput type="number" value={v.sortOrder} onChange={(e) => set("sortOrder", Number(e.target.value) || 0)} /></Field>
      </div>
      <Field label="Descrição curta"><TextInput value={v.description} onChange={(e) => set("description", e.target.value)} /></Field>
      <Field label="Detalhes (ingredientes, tamanhos)"><TextArea value={v.details} onChange={(e) => set("details", e.target.value)} /></Field>
      <Field label="Etiquetas" hint="Separadas por vírgula. Ex.: Zero lactose, Vegano"><TextInput value={v.tags} onChange={(e) => set("tags", e.target.value)} /></Field>
      <ImageUpload value={v.imageUrl} onChange={(url) => set("imageUrl", url)} label="Foto do produto" />
      <div className="flex flex-wrap items-center gap-6">
        <Toggle label="Visível no site" checked={v.active} onChange={(b) => set("active", b)} />
        <Toggle label="Destaque na home" checked={v.featured} onChange={(b) => set("featured", b)} />
      </div>
      <div className="flex gap-3">
        <SaveButton pending={saving} label="Salvar produto" onClick={() => {
          if (!v.name.trim() || !v.categoryId) return;
          const { id: _id, ...rest } = v;
          void _id;
          onSave(rest);
        }} />
        <button type="button" onClick={onCancel} className="text-sm font-bold text-white/60 px-4">Cancelar</button>
      </div>
    </div>
  );
}
