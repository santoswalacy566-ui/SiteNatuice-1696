import { Link } from "wouter";
import { Star, Phone, Navigation, ArrowRight, IceCreamCone, Snowflake, Sparkles, Store, Clock, MapPin } from "lucide-react";
import { SiteLayout, SectionHeading } from "../components/layout";
import { ProductCard } from "../components/product-card";
import { useSite } from "../queries/catalog";
import { isOpenNow } from "../lib/hours";

const highlightIcons = [IceCreamCone, Snowflake, Sparkles, Store];

function Home() {
  const { data, isLoading, isError } = useSite();
  const s = data?.settings;
  const open = s ? isOpenNow(s.store.openFrom, s.store.openTo) : false;
  const featured = data?.products.filter((p) => p.featured).slice(0, 4) ?? data?.products.slice(0, 4) ?? [];
  const mapsDir = s ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.store.mapsQuery)}` : "#";

  return (
    <SiteLayout>
      {isError && <div className="p-10 text-center text-white/60">Não foi possível carregar o site. Tente novamente.</div>}
      {isLoading || !s ? (
        <div className="h-[60vh] flex items-center justify-center text-white/50">Carregando…</div>
      ) : (
        <>
          {/* Hero */}
          <section className="relative overflow-hidden">
            <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-12 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
              <div className="rise">
                <div className="eyebrow mb-5">{s.hero.eyebrow}</div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl leading-[1.02] font-extrabold">
                  <span className="font-script text-accent block text-[0.9em] leading-[1.15] font-normal">Felicidade</span>
                  <span className="block">em forma de sorvete!</span>
                </h1>
                <p className="mt-6 text-lg text-white/75 max-w-xl leading-relaxed">{s.hero.subtitle}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/cardapio" className="btn-gold rounded-full px-7 py-4 font-extrabold inline-flex items-center gap-2">
                    {s.hero.primaryCta} <ArrowRight size={18} />
                  </Link>
                  <Link to="/contato" className="btn-ring rounded-full px-7 py-4 font-bold inline-flex items-center gap-2">
                    {s.hero.secondaryCta}
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/80">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Star size={16} className="fill-accent text-accent" /> {s.rating.score.toString().replace(".", ",")} ({s.rating.total} avaliações)
                  </span>
                  <span className="text-white/30">•</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${open ? "bg-green text-black" : "bg-white/15 text-white"}`}>
                    {open ? "Aberto agora" : "Fechado no momento"}
                  </span>
                </div>
              </div>
              <div className="relative rise rise-d2">
                <div className="absolute -inset-10 rounded-full bg-blue/30 blur-3xl" aria-hidden />
                <img
                  src={s.hero.bannerUrl || "/images/hero-sorvete-3d.png"}
                  alt="Sorvetes 3D Natuice"
                  className="relative float rounded-[28px] w-full h-auto shadow-[0_30px_80px_-20px_rgba(31,111,235,0.6)]"
                />
              </div>
            </div>
          </section>

          {/* Highlights strip */}
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 -mt-4">
            <div className="card-surface rounded-[22px] grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/10 overflow-hidden">
              {s.highlights.map((h, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <div key={h.title + i} className="p-6 text-center flex flex-col items-center gap-2">
                    <Icon className="text-accent" size={30} strokeWidth={1.6} />
                    <div className="font-bold">{h.title}</div>
                    <div className="text-xs text-white/55">{h.subtitle}</div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Featured */}
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 py-20">
            <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
              <SectionHeading eyebrow="Nossas delícias" title="Produtos em destaque" />
              <Link to="/cardapio" className="inline-flex items-center gap-2 text-accent font-bold hover:underline">
                Ver cardápio completo <ArrowRight size={16} />
              </Link>
            </div>
            {featured.length === 0 ? (
              <p className="text-white/50">Cadastre produtos em destaque no painel.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            )}
          </section>

          {/* Promotions */}
          {data.promotions.length > 0 && (
            <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20">
              <SectionHeading eyebrow="Aproveite" title="Promoções" />
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {data.promotions.map((p) => (
                  <div key={p.id} className="rounded-[20px] p-6 bg-gradient-to-br from-blue to-blue/40 border border-white/10">
                    <h3 className="text-2xl font-extrabold">{p.title}</h3>
                    {p.description && <p className="mt-2 text-white/85">{p.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Ratings + about */}
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20 grid gap-10 md:grid-cols-2">
            <div className="card-surface rounded-[24px] p-8">
              <div className="eyebrow mb-4">Avaliações dos clientes</div>
              <div className="flex items-end gap-4">
                <div className="text-7xl font-extrabold text-accent leading-none">{s.rating.score.toString().replace(".", ",")}</div>
                <div className="pb-2">
                  <div className="flex gap-1 text-accent">
                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={20} className="fill-current" />)}
                  </div>
                  <div className="text-white/60 text-sm mt-1">de 5 · {s.rating.total} avaliações</div>
                </div>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {s.rating.highlights.map((h) => (
                  <li key={h} className="text-sm flex gap-2 items-start text-white/80">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green shrink-0" />{h}
                  </li>
                ))}
              </ul>
              {s.rating.googleReviewsUrl && (
                <a href={s.rating.googleReviewsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex text-accent font-bold hover:underline">
                  Ver avaliações no Google
                </a>
              )}
            </div>
            <div className="flex flex-col justify-center">
              <SectionHeading eyebrow="Desde 2004" title={s.history.title} />
              <p className="mt-5 text-white/75 leading-relaxed">{s.history.text}</p>
              <p className="mt-4 text-accent font-bold">{s.history.concept}</p>
              <Link to="/historia" className="mt-6 inline-flex items-center gap-2 text-accent font-bold hover:underline">
                Conheça nossa história <ArrowRight size={16} />
              </Link>
            </div>
          </section>

          {/* Store info */}
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20">
            <div className="card-surface rounded-[24px] p-6 md:p-10 grid gap-8 md:grid-cols-3">
              <div className="flex gap-4">
                <MapPin className="text-accent shrink-0" size={26} />
                <div>
                  <div className="font-bold mb-1">Endereço</div>
                  <p className="text-white/70 text-sm leading-relaxed">{s.store.address}</p>
                  <p className="text-white/50 text-xs mt-1">{s.store.nearby}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="text-accent shrink-0" size={26} />
                <div>
                  <div className="font-bold mb-1">Funcionamento</div>
                  <p className="text-white/70 text-sm">{s.store.hours}</p>
                  <p className={`text-xs mt-1 font-bold ${open ? "text-green" : "text-white/50"}`}>{open ? "Aberto agora" : "Fechado no momento"}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 md:items-end md:justify-center">
                <a href={mapsDir} target="_blank" rel="noreferrer" className="btn-gold rounded-full px-6 py-3 font-bold inline-flex items-center gap-2 w-fit">
                  <Navigation size={18} /> Como chegar
                </a>
                <a href={`tel:${s.store.phoneHref}`} className="btn-ring rounded-full px-6 py-3 font-bold inline-flex items-center gap-2 w-fit">
                  <Phone size={18} /> {s.store.phone}
                </a>
              </div>
            </div>
          </section>

          {/* Closing banner */}
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-blue via-blue to-[#0d3fa0] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-yellow/20 blur-2xl" aria-hidden />
              <div className="relative">
                <p className="font-script text-4xl md:text-5xl text-white">Venha ser feliz com a Natuice!</p>
                <p className="text-white/85 mt-3">Sorvetes, picolés, açaí e self-service por quilo no Ipiranga.</p>
              </div>
              <Link to="/contato" className="relative btn-gold rounded-full px-8 py-4 font-extrabold inline-flex items-center gap-2">
                Visite nossa loja <ArrowRight size={18} />
              </Link>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}

export default Home;
