import { useEffect, useState } from "react";
import { Card, Field, TextInput, TextArea, ColorInput, ImageUpload, SaveButton } from "./ui";
import type { SiteSettings } from "../../../api/lib/defaults";

type Section = "theme" | "brand" | "hero" | "pages";
type Props = {
  settings: SiteSettings;
  pending: boolean;
  onSave: (section: Section, value: unknown) => void;
};

export function ThemeCard({ settings, pending, onSave }: Props) {
  const [theme, setTheme] = useState(settings.theme);
  useEffect(() => setTheme(settings.theme), [settings.theme]);
  return (
    <Card title="Cores do site" action={<SaveButton pending={pending} label="Salvar cores" onClick={() => onSave("theme", theme)} />}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ColorInput label="Fundo" value={theme.background} onChange={(v) => setTheme({ ...theme, background: v })} />
        <ColorInput label="Superfície" value={theme.surface} onChange={(v) => setTheme({ ...theme, surface: v })} />
        <ColorInput label="Destaque (dourado)" value={theme.accent} onChange={(v) => setTheme({ ...theme, accent: v })} />
        <ColorInput label="Texto" value={theme.text} onChange={(v) => setTheme({ ...theme, text: v })} />
        <ColorInput label="Azul" value={theme.blue} onChange={(v) => setTheme({ ...theme, blue: v })} />
        <ColorInput label="Verde" value={theme.green} onChange={(v) => setTheme({ ...theme, green: v })} />
        <ColorInput label="Vermelho" value={theme.red} onChange={(v) => setTheme({ ...theme, red: v })} />
        <ColorInput label="Amarelo" value={theme.yellow} onChange={(v) => setTheme({ ...theme, yellow: v })} />
      </div>
    </Card>
  );
}

export function BrandCard({ settings, pending, onSave }: Props) {
  const [brand, setBrand] = useState(settings.brand);
  useEffect(() => setBrand(settings.brand), [settings.brand]);
  return (
    <Card title="Logotipo e nome" action={<SaveButton pending={pending} label="Salvar" onClick={() => onSave("brand", brand)} />}>
      <div className="grid gap-5">
        <ImageUpload label="Logotipo" value={brand.logoUrl} onChange={(url) => setBrand({ ...brand, logoUrl: url ?? "" })} />
        <Field label="Nome da marca"><TextInput value={brand.name} onChange={(e) => setBrand({ ...brand, name: e.target.value })} /></Field>
        <Field label="Slogan"><TextInput value={brand.tagline} onChange={(e) => setBrand({ ...brand, tagline: e.target.value })} /></Field>
      </div>
    </Card>
  );
}

export function HeroCard({ settings, pending, onSave }: Props) {
  const [hero, setHero] = useState(settings.hero);
  useEffect(() => setHero(settings.hero), [settings.hero]);
  return (
    <Card title="Página inicial (banner)" action={<SaveButton pending={pending} label="Salvar banner" onClick={() => onSave("hero", hero)} />}>
      <div className="grid gap-4">
        <Field label="Texto pequeno acima do título"><TextInput value={hero.eyebrow} onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })} /></Field>
        <Field label="Título"><TextInput value={hero.title} onChange={(e) => setHero({ ...hero, title: e.target.value })} /></Field>
        <Field label="Subtítulo"><TextArea value={hero.subtitle} onChange={(e) => setHero({ ...hero, subtitle: e.target.value })} /></Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Botão principal"><TextInput value={hero.primaryCta} onChange={(e) => setHero({ ...hero, primaryCta: e.target.value })} /></Field>
          <Field label="Botão secundário"><TextInput value={hero.secondaryCta} onChange={(e) => setHero({ ...hero, secondaryCta: e.target.value })} /></Field>
        </div>
        <ImageUpload label="Imagem do banner" value={hero.bannerUrl || null} onChange={(url) => setHero({ ...hero, bannerUrl: url ?? "" })} />
      </div>
    </Card>
  );
}

export function PagesCard({ settings, pending, onSave }: Props) {
  const [pages, setPages] = useState(settings.pages);
  useEffect(() => setPages(settings.pages), [settings.pages]);
  return (
    <Card title="Títulos do cardápio e contato" action={<SaveButton pending={pending} label="Salvar títulos" onClick={() => onSave("pages", pages)} />}>
      <div className="grid gap-4">
        <Field label="Título do cardápio"><TextInput value={pages.menuTitle} onChange={(e) => setPages({ ...pages, menuTitle: e.target.value })} /></Field>
        <Field label="Texto do cardápio"><TextArea value={pages.menuIntro} onChange={(e) => setPages({ ...pages, menuIntro: e.target.value })} /></Field>
        <Field label="Título da página de contato"><TextInput value={pages.contactTitle} onChange={(e) => setPages({ ...pages, contactTitle: e.target.value })} /></Field>
      </div>
    </Card>
  );
}
