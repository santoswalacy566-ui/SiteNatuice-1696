import { Link } from "wouter";
import { Scale, ArrowRight } from "lucide-react";
import { SiteLayout, SectionHeading } from "../components/layout";
import { useSite } from "../queries/catalog";

function SelfService() {
  const { data, isLoading } = useSite();
  const s = data?.settings.selfService;
  const hours = data?.settings.store.hours;
  const images = s?.images?.length ? s.images : ["/images/prod-sorvete-massa.png", "/images/prod-acai.png"];

  return (
    <SiteLayout>
      {isLoading || !s ? (
        <div className="h-[50vh] flex items-center justify-center text-white/50">Carregando…</div>
      ) : (
        <>
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pt-14 pb-16 grid gap-10 md:grid-cols-2 items-center">
            <div className="rise">
              <div className="eyebrow mb-4">Monte do seu jeito</div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">{s.title}</h1>
              <p className="mt-6 text-lg text-white/75 leading-relaxed">{s.text}</p>
              <p className="mt-4 text-white/60 text-sm">{hours}</p>
              <Link to="/contato" className="btn-gold mt-8 rounded-full px-7 py-4 font-extrabold inline-flex items-center gap-2">
                Como chegar <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-5 rise rise-d2">
              {images.slice(0, 2).map((src, i) => (
                <img key={src + i} src={src} alt="Sobremesas do self-service" loading="lazy" className={`rounded-[24px] w-full aspect-square object-cover card-surface p-3 ${i === 1 ? "mt-10" : ""}`} />
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20">
            <SectionHeading eyebrow="Passo a passo" title="Como funciona" />
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {s.steps.map((step, i) => (
                <li key={step + i} className="card-surface rounded-[22px] p-7 relative">
                  <div className="text-6xl font-extrabold text-accent/25 absolute right-5 top-3">{String(i + 1).padStart(2, "0")}</div>
                  <Scale className="text-accent mb-4" size={28} />
                  <p className="font-bold text-lg relative">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-24">
            <div className="rounded-[28px] bg-gradient-to-r from-green/80 to-blue p-10 md:p-14 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <p className="font-script text-4xl">Monte a sua combinação</p>
                <p className="text-white/85 mt-2">Variedade de sabores e acompanhamentos para montar a sua.</p>
              </div>
              <Link to="/cardapio" className="btn-gold rounded-full px-8 py-4 font-extrabold inline-flex items-center gap-2">
                Ver cardápio <ArrowRight size={18} />
              </Link>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}

export default SelfService;
