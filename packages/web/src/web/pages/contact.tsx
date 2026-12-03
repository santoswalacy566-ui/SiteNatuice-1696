import { Navigation, Phone, MapPin, Clock, Instagram } from "lucide-react";
import { SiteLayout, SectionHeading } from "../components/layout";
import { useSite } from "../queries/catalog";
import { isOpenNow } from "../lib/hours";

function Contact() {
  const { data, isLoading } = useSite();
  const s = data?.settings.store;
  const title = data?.settings.pages.contactTitle ?? "Localização e contato";
  const open = s ? isOpenNow(s.openFrom, s.openTo) : false;
  const q = s ? encodeURIComponent(s.mapsQuery) : "";

  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1200px] px-5 md:px-10 pt-14 pb-10">
        <SectionHeading eyebrow="Visite a Natuice" title={title} />
      </section>
      {isLoading || !s ? (
        <div className="h-[40vh] flex items-center justify-center text-white/50">Carregando…</div>
      ) : (
        <section className="mx-auto max-w-[1200px] px-5 md:px-10 pb-24 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <div className="card-surface rounded-[22px] p-6 flex gap-4">
              <MapPin className="text-accent shrink-0" />
              <div>
                <div className="font-bold">Endereço</div>
                <p className="text-white/75 text-sm mt-1">{s.address}</p>
                <p className="text-white/50 text-xs mt-2">{s.nearby}</p>
              </div>
            </div>
            <div className="card-surface rounded-[22px] p-6 flex gap-4">
              <Clock className="text-accent shrink-0" />
              <div>
                <div className="font-bold">Horário de funcionamento</div>
                <p className="text-white/75 text-sm mt-1">{s.hours}</p>
                <p className={`text-xs font-bold mt-2 ${open ? "text-green" : "text-white/50"}`}>{open ? "Aberto agora" : "Fechado no momento"}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer" className="btn-gold rounded-full px-5 py-3.5 font-bold inline-flex items-center justify-center gap-2">
                <Navigation size={18} /> Rotas
              </a>
              <a href={`tel:${s.phoneHref}`} className="btn-ring rounded-full px-5 py-3.5 font-bold inline-flex items-center justify-center gap-2">
                <Phone size={18} /> Ligar
              </a>
              <a href={s.instagramUrl} target="_blank" rel="noreferrer" className="btn-ring rounded-full px-5 py-3.5 font-bold inline-flex items-center justify-center gap-2">
                <Instagram size={18} /> Instagram
              </a>
            </div>
            <p className="text-white/60 text-sm">Telefone: <span className="text-white font-bold">{s.phone}</span></p>
          </div>
          <div className="card-surface rounded-[24px] p-2 min-h-[420px]">
            <iframe
              title="Mapa da Sorvetes Natuice"
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              className="w-full h-full min-h-[420px] rounded-[20px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

export default Contact;
