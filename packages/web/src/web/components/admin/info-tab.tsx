import { useEffect, useState } from "react";
import { Card, Field, TextInput, TextArea, SaveButton, ImageUpload, linesToText, textToLines, textToPairs } from "./ui";
import type { SiteSettings } from "../../../api/lib/defaults";

type Section = "store" | "history" | "rating" | "highlights" | "specialLines" | "selfService";
type Props = {
  settings: SiteSettings;
  pending: boolean;
  onSave: (section: Section, value: unknown) => void;
};

export function StoreCard({ settings, pending, onSave }: Props) {
  const [s, setS] = useState(settings.store);
  const [activities, setActivities] = useState(linesToText(settings.store.activities));
  useEffect(() => { setS(settings.store); setActivities(linesToText(settings.store.activities)); }, [settings.store]);
  return (
    <Card title="Loja e contato" action={<SaveButton pending={pending} label="Salvar loja" onClick={() => onSave("store", { ...s, activities: textToLines(activities) })} />}>
      <div className="grid gap-4">
        <Field label="Nome da loja"><TextInput value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} /></Field>
        <Field label="Endereço"><TextInput value={s.address} onChange={(e) => setS({ ...s, address: e.target.value })} /></Field>
        <Field label="Busca para o mapa" hint="Usada no mapa e na rota."><TextInput value={s.mapsQuery} onChange={(e) => setS({ ...s, mapsQuery: e.target.value })} /></Field>
        <Field label="Referência do local"><TextInput value={s.nearby} onChange={(e) => setS({ ...s, nearby: e.target.value })} /></Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Telefone (exibição)"><TextInput value={s.phone} onChange={(e) => setS({ ...s, phone: e.target.value })} /></Field>
          <Field label="Telefone (link, com +55)"><TextInput value={s.phoneHref} onChange={(e) => setS({ ...s, phoneHref: e.target.value })} /></Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Instagram (usuário)"><TextInput value={s.instagram} onChange={(e) => setS({ ...s, instagram: e.target.value })} /></Field>
          <Field label="Instagram (link)"><TextInput value={s.instagramUrl} onChange={(e) => setS({ ...s, instagramUrl: e.target.value })} /></Field>
        </div>
        <Field label="Horário (texto)"><TextInput value={s.hours} onChange={(e) => setS({ ...s, hours: e.target.value })} /></Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Abre às (hora)"><TextInput type="number" min={0} max={23} value={s.openFrom} onChange={(e) => setS({ ...s, openFrom: Number(e.target.value) })} /></Field>
          <Field label="Fecha às (hora)"><TextInput type="number" min={0} max={23} value={s.openTo} onChange={(e) => setS({ ...s, openTo: Number(e.target.value) })} /></Field>
        </div>
        <Field label="Atividades" hint="Uma por linha."><TextArea value={activities} onChange={(e) => setActivities(e.target.value)} /></Field>
      </div>
    </Card>
  );
}

export function HistoryCard({ settings, pending, onSave }: Props) {
  const [h, setH] = useState(settings.history);
  useEffect(() => setH(settings.history), [settings.history]);
  return (
    <Card title="História" action={<SaveButton pending={pending} label="Salvar história" onClick={() => onSave("history", h)} />}>
      <div className="grid gap-4">
        <Field label="Título"><TextInput value={h.title} onChange={(e) => setH({ ...h, title: e.target.value })} /></Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Fundação"><TextInput value={h.founded} onChange={(e) => setH({ ...h, founded: e.target.value })} /></Field>
          <Field label="Cidade de origem"><TextInput value={h.city} onChange={(e) => setH({ ...h, city: e.target.value })} /></Field>
        </div>
        <Field label="Texto"><TextArea value={h.text} onChange={(e) => setH({ ...h, text: e.target.value })} /></Field>
        <Field label="Conceito"><TextInput value={h.concept} onChange={(e) => setH({ ...h, concept: e.target.value })} /></Field>
      </div>
    </Card>
  );
}

export function RatingCard({ settings, pending, onSave }: Props) {
  const [r, setR] = useState(settings.rating);
  const [hl, setHl] = useState(linesToText(settings.rating.highlights));
  useEffect(() => { setR(settings.rating); setHl(linesToText(settings.rating.highlights)); }, [settings.rating]);
  return (
    <Card title="Avaliações" action={<SaveButton pending={pending} label="Salvar avaliações" onClick={() => onSave("rating", { ...r, highlights: textToLines(hl) })} />}>
      <div className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nota" hint="Ex.: 4.7"><TextInput type="number" step="0.1" min={0} max={5} value={r.score} onChange={(e) => setR({ ...r, score: Number(e.target.value) })} /></Field>
          <Field label="Total de avaliações"><TextInput type="number" min={0} value={r.total} onChange={(e) => setR({ ...r, total: Number(e.target.value) })} /></Field>
        </div>
        <Field label="Destaques" hint="Uma frase por linha."><TextArea value={hl} onChange={(e) => setHl(e.target.value)} /></Field>
        <Field label="Link de avaliações no Google (opcional)"><TextInput value={r.googleReviewsUrl} onChange={(e) => setR({ ...r, googleReviewsUrl: e.target.value })} /></Field>
      </div>
    </Card>
  );
}

export function HighlightsCard({ settings, pending, onSave }: Props) {
  const [text, setText] = useState(linesToText(settings.highlights, "subtitle"));
  useEffect(() => setText(linesToText(settings.highlights, "subtitle")), [settings.highlights]);
  return (
    <Card title="Destaques da home" action={<SaveButton pending={pending} label="Salvar destaques" onClick={() => onSave("highlights", textToPairs(text, "subtitle"))} />}>
      <Field label="Um por linha, no formato: Título | Subtítulo"><TextArea value={text} onChange={(e) => setText(e.target.value)} /></Field>
    </Card>
  );
}

export function SpecialLinesCard({ settings, pending, onSave }: Props) {
  const [text, setText] = useState(linesToText(settings.specialLines, "description"));
  useEffect(() => setText(linesToText(settings.specialLines, "description")), [settings.specialLines]);
  return (
    <Card title="Linhas especiais" action={<SaveButton pending={pending} label="Salvar linhas" onClick={() => onSave("specialLines", textToPairs(text, "description"))} />}>
      <Field label="Um por linha, no formato: Título | Descrição"><TextArea value={text} onChange={(e) => setText(e.target.value)} /></Field>
    </Card>
  );
}

export function SelfServiceCard({ settings, pending, onSave }: Props) {
  const [s, setS] = useState(settings.selfService);
  const [steps, setSteps] = useState(linesToText(settings.selfService.steps));
  useEffect(() => { setS(settings.selfService); setSteps(linesToText(settings.selfService.steps)); }, [settings.selfService]);
  return (
    <Card title="Self-service" action={<SaveButton pending={pending} label="Salvar self-service" onClick={() => onSave("selfService", { ...s, steps: textToLines(steps) })} />}>
      <div className="grid gap-4">
        <Field label="Título"><TextInput value={s.title} onChange={(e) => setS({ ...s, title: e.target.value })} /></Field>
        <Field label="Texto"><TextArea value={s.text} onChange={(e) => setS({ ...s, text: e.target.value })} /></Field>
        <Field label="Passos, um por linha"><TextArea value={steps} onChange={(e) => setSteps(e.target.value)} /></Field>
        <ImageUpload label="Foto do self-service" value={s.images[0] ?? null} onChange={(url) => setS({ ...s, images: url ? [url] : [] })} />
      </div>
    </Card>
  );
}
