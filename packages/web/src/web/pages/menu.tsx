import { useMemo, useState } from "react";
import { SiteLayout, SectionHeading } from "../components/layout";
import { ProductCard } from "../components/product-card";
import { useSite } from "../queries/catalog";

function Menu() {
  const { data, isLoading } = useSite();
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(() => data?.categories.slice().sort((a, b) => a.sortOrder - b.sortOrder) ?? [], [data]);
  const products = useMemo(() => {
    const list = data?.products ?? [];
    const filtered = active === "all" ? list : list.filter((p) => p.categoryId === active);
    return filtered.slice().sort((a, b) => a.sortOrder - b.sortOrder);
  }, [data, active]);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1200px] px-5 md:px-10 pt-14 pb-10">
        <SectionHeading eyebrow="Cardápio" title={data?.settings.pages.menuTitle ?? "Cardápio digital"} />
        <p className="mt-4 text-white/70 max-w-2xl">{data?.settings.pages.menuIntro}</p>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2 -mx-1 px-1" role="tablist">
          {[{ id: "all", name: "Todos" }, ...categories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-bold text-sm border transition-colors ${
                active === c.id ? "bg-accent text-black border-accent" : "border-white/20 text-white/80 hover:border-accent"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-16">
        {isLoading ? (
          <p className="text-white/50">Carregando cardápio…</p>
        ) : products.length === 0 ? (
          <p className="text-white/50">Nenhum produto cadastrado nesta categoria ainda.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </section>

      {data && data.settings.specialLines.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20">
          <SectionHeading eyebrow="Linhas especiais" title="Para cada necessidade" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.settings.specialLines.map((l) => (
              <div key={l.title} className="card-surface rounded-[20px] p-6">
                <div className="h-2 w-12 rounded-full bg-green mb-4" />
                <h3 className="font-bold text-lg">{l.title}</h3>
                <p className="text-white/65 text-sm mt-2">{l.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

export default Menu;
