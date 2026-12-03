import { useState } from "react";
import { Card, TextInput, SaveButton } from "./ui";
import type { Category, Product } from "../../types";

type Props = {
  categories: Category[];
  products: Product[];
  saving: boolean;
  onSave: (changed: Product[]) => Promise<unknown>;
};

/** One list of every product with its price. Only edited rows are saved. */
export function PricesTab({ categories, products, saving, onSave }: Props) {
  const [prices, setPrices] = useState<Record<string, string>>({});

  const valueOf = (p: Product) => prices[p.id] ?? p.price ?? "";
  const changed = products.filter((p) => valueOf(p).trim() !== (p.price ?? "").trim());
  const sortedCats = categories.slice().sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <Card
      title="Preços"
      action={
        <SaveButton
          pending={saving}
          disabled={changed.length === 0}
          label={changed.length ? `Salvar ${changed.length} ${changed.length === 1 ? "preço" : "preços"}` : "Nada para salvar"}
          onClick={() => {
            const items = changed.map((p) => ({ ...p, price: valueOf(p).trim() || null }));
            onSave(items).then(() => setPrices({})).catch(() => {});
          }}
        />
      }
    >
      <p className="text-sm text-white/60 -mt-2 mb-5">Deixe o preço vazio para o site mostrar “Consulte”.</p>
      <div className="grid gap-6">
        {sortedCats.map((cat) => {
          const items = products
            .filter((p) => p.categoryId === cat.id)
            .sort((a, b) => a.sortOrder - b.sortOrder);
          if (items.length === 0) return null;
          return (
            <section key={cat.id}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-2">{cat.name}</h4>
              <ul className="grid gap-2">
                {items.map((p) => (
                  <li key={p.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-xl bg-black/30 border border-white/10 px-4 py-3">
                    <span className="flex-1 min-w-0 font-bold">{p.name}</span>
                    <div className="sm:w-56">
                      <TextInput
                        aria-label={`Preço de ${p.name}`}
                        placeholder="Consulte"
                        value={valueOf(p)}
                        onChange={(e) => setPrices({ ...prices, [p.id]: e.target.value })}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Card>
  );
}
