import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { SiteLayout, SectionHeading } from "../components/layout";
import { useSite } from "../queries/catalog";

function History() {
  const { data, isLoading } = useSite();
  const h = data?.settings.history;
  const activities = data?.settings.store.activities ?? [];

  return (
    <SiteLayout>
      {isLoading || !h ? (
        <div className="h-[50vh] flex items-center justify-center text-white/50">Carregando…</div>
      ) : (
        <>
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pt-14 pb-16 grid gap-12 md:grid-cols-[1fr_1.2fr] items-center">
            <div className="rise">
              <div className="font-script text-accent text-[7rem] md:text-[9rem] leading-none">{h.founded}</div>
              <div className="eyebrow -mt-4">Fundada em {h.city}</div>
            </div>
            <div className="rise rise-d2">
              <SectionHeading eyebrow="Nossa história" title={h.title} />
              <p className="mt-6 text-lg text-white/75 leading-relaxed">{h.text}</p>
            </div>
          </section>

          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-20 grid gap-6 md:grid-cols-2">
            <div className="card-surface rounded-[24px] p-8">
              <div className="eyebrow mb-3">Conceito</div>
              <p className="text-2xl font-extrabold leading-snug">{h.concept}</p>
              <p className="font-script text-accent text-3xl mt-6">Felicidade em forma de sorvete!</p>
            </div>
            <div className="card-surface rounded-[24px] p-8">
              <div className="eyebrow mb-3">O que oferecemos</div>
              <ul className="grid grid-cols-2 gap-3">
                {activities.map((a) => (
                  <li key={a} className="flex gap-2 text-white/80"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />{a}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-24 text-center">
            <p className="text-white/70 mb-6">Venha conhecer a loja e provar.</p>
            <Link to="/cardapio" className="btn-gold rounded-full px-8 py-4 font-extrabold inline-flex items-center gap-2">
              Conheça nosso cardápio <ArrowRight size={18} />
            </Link>
          </section>
        </>
      )}
    </SiteLayout>
  );
}

export default History;
