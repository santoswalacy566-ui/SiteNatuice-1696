import { useState } from "react";
import { IceCreamCone, Info, X } from "lucide-react";
import type { Product } from "../types";

const tones = ["from-blue-500/40", "from-green-500/35", "from-red-500/35", "from-yellow-400/35"];

export function ProductImage({ src, name, index = 0 }: { src?: string | null; name: string; index?: number }) {
  if (src) {
    return <img src={src} alt={name} loading="lazy" className="w-full h-full object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.45)]" />;
  }
  return (
    <div className={`w-full h-full rounded-full bg-gradient-to-br ${tones[index % tones.length]} to-transparent flex items-center justify-center`}>
      <IceCreamCone className="text-accent/80" size={56} strokeWidth={1.5} />
    </div>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [info, setInfo] = useState(false);
  const tags = product.tags ? product.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  return (
    <article className="card-surface rounded-[20px] p-5 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1">
      <div className="aspect-square w-full p-3">
        <ProductImage src={product.imageUrl} name={product.name} index={index} />
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-xl font-bold leading-tight">{product.name}</h3>
        {product.description && <p className="text-white/65 text-sm leading-relaxed line-clamp-2">{product.description}</p>}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tags.map((t) => (
              <span key={t} className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-green/15 text-green border border-green/30">{t}</span>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
        <span className="font-extrabold text-accent text-lg">{product.price || "Consulte"}</span>
        <button
          onClick={() => setInfo(true)}
          className="btn-ring rounded-full px-4 py-2 text-sm font-bold inline-flex items-center gap-2"
        >
          <Info size={16} /> Informações
        </button>
      </div>
      {info && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <button type="button" aria-label="Fechar informações" className="absolute inset-0 cursor-default" onClick={() => setInfo(false)} />
          <section aria-label={product.name} className="card-surface rounded-[24px] max-w-md w-full p-7 relative">
            <button className="absolute right-4 top-4 p-2 rounded-full hover:bg-white/10" aria-label="Fechar" onClick={() => setInfo(false)}>
              <X size={20} />
            </button>
            <h3 className="text-2xl font-extrabold pr-10">{product.name}</h3>
            <p className="text-accent font-bold mt-1">{product.price || "Consulte o preço na loja"}</p>
            <p className="text-white/75 mt-4 leading-relaxed whitespace-pre-line">
              {product.details || product.description || "Mais informações em breve. Fale com a loja."}
            </p>
          </section>
        </div>
      )}
    </article>
  );
}
