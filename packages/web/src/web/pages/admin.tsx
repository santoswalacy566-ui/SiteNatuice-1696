import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  ArrowLeft, BadgeDollarSign, ChevronRight, Image as ImageIcon, Loader2, LogOut,
  Palette, Store, Tag, Type, UtensilsCrossed, type LucideIcon,
} from "lucide-react";
import { authClient } from "../lib/auth";
import { client } from "../lib/api";
import { useAdminMe, useAdminList, useAdminMutations } from "../queries/admin";
import { BrandCard, HeroCard, PagesCard, ThemeCard } from "../components/admin/identity-tab";
import { HighlightsCard, HistoryCard, RatingCard, SelfServiceCard, SpecialLinesCard, StoreCard } from "../components/admin/info-tab";
import { MenuTab } from "../components/admin/menu-tab";
import { PricesTab } from "../components/admin/prices-tab";
import { PromotionsTab } from "../components/admin/promotions-tab";
import { Card, Field, TextInput } from "../components/admin/ui";

type SectionId = "brand" | "texts" | "store" | "menu" | "prices" | "promotions" | "theme";
type SettingsSection = Parameters<typeof client.admin.saveSettings>[0]["section"];

const sections: Array<{ id: SectionId; label: string; desc: string; icon: LucideIcon }> = [
  { id: "brand", label: "Logotipo e nome", desc: "Trocar a logo, o nome e o slogan", icon: ImageIcon },
  { id: "texts", label: "Textos do site", desc: "Banner, história, avaliações e mais", icon: Type },
  { id: "store", label: "Loja e contato", desc: "Endereço, telefone e horário", icon: Store },
  { id: "menu", label: "Catálogo", desc: "Categorias e produtos com fotos", icon: UtensilsCrossed },
  { id: "prices", label: "Preços", desc: "Alterar o preço de cada produto", icon: BadgeDollarSign },
  { id: "promotions", label: "Promoções", desc: "Ofertas exibidas no site", icon: Tag },
  { id: "theme", label: "Cores", desc: "Cores do site", icon: Palette },
];

function errorMessage(err: unknown, fallback: string) {
  return err instanceof Error && err.message ? err.message : fallback;
}

function Admin() {
  const session = authClient.useSession();
  const me = useAdminMe();
  const signedIn = !!session.data?.user;
  const isAdmin = me.isSuccess && me.data?.isAdmin === true;
  const forbidden = signedIn && me.isError && (me.error as { code?: string })?.code === "FORBIDDEN";

  if (session.isPending || (signedIn && me.isPending)) {
    return <Centered><Loader2 className="animate-spin" /></Centered>;
  }
  if (!signedIn) return <Centered><LoginCard /></Centered>;
  if (forbidden) {
    return (
      <Centered>
        <Card title="Sem acesso">
          <p className="text-white/70 text-sm">Esta conta não tem permissão de administrador.</p>
          <div className="mt-5 flex gap-3">
            <button onClick={() => authClient.signOut()} className="btn-ring rounded-full px-5 py-2.5 text-sm font-bold">Sair</button>
            <Link to="/" className="text-sm font-bold text-accent self-center">Voltar ao site</Link>
          </div>
        </Card>
      </Centered>
    );
  }
  if (!isAdmin) return <Centered><Card title="Erro"><p className="text-sm text-white/70">Não foi possível verificar o acesso. Recarregue a página.</p></Card></Centered>;

  return <Panel />;
}

function Centered({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen flex items-center justify-center p-5 bg-bg text-text">{children}</main>;
}

/** Only a name and a password. No sign-up, no third-party login. */
function LoginCard() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await authClient.signIn.username({ username: username.trim(), password });
    setBusy(false);
    if (res.error) setError("Nome ou senha incorretos.");
    else window.location.reload();
  }

  return (
    <Card title="Entrar no painel">
      <form onSubmit={submit} className="grid gap-4 w-[min(92vw,380px)]">
        <Field label="Nome"><TextInput autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)} /></Field>
        <Field label="Senha"><TextInput type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        {error && <p className="text-sm text-red">{error}</p>}
        <button type="submit" disabled={busy} className="btn-gold rounded-full px-6 py-3 font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-60">
          {busy && <Loader2 size={16} className="animate-spin" />}
          Entrar
        </button>
      </form>
    </Card>
  );
}

function Panel() {
  const [section, setSection] = useState<SectionId | null>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const list = useAdminList(true);
  const m = useAdminMutations();

  const run = async <T,>(p: Promise<T>, okText: string) => {
    setNotice(null);
    try {
      const r = await p;
      setNotice({ kind: "ok", text: okText });
      return r;
    } catch (err) {
      setNotice({ kind: "err", text: errorMessage(err, "Falha ao salvar.") });
      throw err;
    }
  };

  const saving = m.saveSettings.isPending || m.saveCategory.isPending || m.saveProduct.isPending || m.savePromotion.isPending;
  const data = list.data;
  const current = sections.find((s) => s.id === section);

  const saveSettings = (s: SettingsSection, value: unknown, okText = "Salvo com sucesso.") =>
    run(m.saveSettings.mutateAsync({ section: s, value } as Parameters<typeof client.admin.saveSettings>[0]), okText).catch(() => {});

  const goHome = () => { setSection(null); setNotice(null); };

  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="sticky top-0 z-20 bg-bg/90 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-[1000px] px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display font-extrabold truncate">Painel Natuice</span>
            <Link to="/" className="text-xs text-white/60 hover:text-white shrink-0">Ver site</Link>
          </div>
          <button onClick={() => authClient.signOut()} className="text-sm text-white/70 hover:text-white inline-flex items-center gap-1.5 py-2 shrink-0">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-4 md:px-8 py-6 md:py-10">
        {!section && (
          <>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold">O que você quer editar?</h1>
            <p className="text-white/60 mt-1 text-sm">Escolha uma área. O que você salvar aparece no site na hora.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSection(s.id); setNotice(null); }}
                  className="card-surface rounded-2xl p-5 text-left flex items-center gap-4 min-h-[92px] border border-white/10 hover:border-accent transition-colors"
                >
                  <span className="h-12 w-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <s.icon size={24} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold text-lg">{s.label}</span>
                    <span className="block text-sm text-white/60">{s.desc}</span>
                  </span>
                  <ChevronRight className="text-white/40 shrink-0" />
                </button>
              ))}
            </div>
          </>
        )}

        {section && current && (
          <>
            <button onClick={goHome} className="inline-flex items-center gap-2 text-sm font-bold text-white/70 hover:text-white py-2 mb-2">
              <ArrowLeft size={18} /> Voltar ao início
            </button>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold mb-5">{current.label}</h1>

            {notice && (
              <div className={`mb-5 rounded-xl px-4 py-3 text-sm font-semibold ${notice.kind === "ok" ? "bg-green/15 text-green" : "bg-red/15 text-red"}`}>
                {notice.text}
              </div>
            )}

            {list.isPending || !data ? (
              <div className="py-20 flex justify-center text-white/50"><Loader2 className="animate-spin" /></div>
            ) : (
              <div className={section === "menu" || section === "prices" || section === "promotions" ? "" : "max-w-3xl"}>
                {section === "brand" && (
                  <BrandCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Logotipo e nome salvos.")} />
                )}
                {section === "texts" && (
                  <div className="grid gap-5">
                    <HeroCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Banner salvo.")} />
                    <PagesCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Títulos salvos.")} />
                    <HistoryCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "História salva.")} />
                    <RatingCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Avaliações salvas.")} />
                    <HighlightsCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Destaques salvos.")} />
                    <SpecialLinesCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Linhas salvas.")} />
                    <SelfServiceCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Self-service salvo.")} />
                  </div>
                )}
                {section === "store" && (
                  <StoreCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Loja salva.")} />
                )}
                {section === "theme" && (
                  <ThemeCard settings={data.settings} pending={saving} onSave={(s, v) => saveSettings(s, v, "Cores salvas.")} />
                )}
                {section === "menu" && (
                  <MenuTab
                    categories={data.categories}
                    products={data.products}
                    saving={saving}
                    onSaveCategory={(c) => run(m.saveCategory.mutateAsync({ ...c, sortOrder: c.sortOrder, active: c.active ?? true }), "Categoria salva.").catch(() => {})}
                    onDeleteCategory={(id) => run(m.deleteCategory.mutateAsync({ id }), "Categoria excluída.").catch(() => {})}
                    onSaveProduct={(p) => run(m.saveProduct.mutateAsync(p as Parameters<typeof client.admin.saveProduct>[0]), "Produto salvo.").catch(() => {})}
                    onDeleteProduct={(id) => run(m.deleteProduct.mutateAsync({ id }), "Produto excluído.").catch(() => {})}
                  />
                )}
                {section === "prices" && (
                  <PricesTab
                    categories={data.categories}
                    products={data.products}
                    saving={saving}
                    onSave={(items) => run(
                      Promise.all(items.map((p) => m.saveProduct.mutateAsync(p as Parameters<typeof client.admin.saveProduct>[0]))),
                      items.length === 1 ? "Preço salvo." : "Preços salvos.",
                    )}
                  />
                )}
                {section === "promotions" && (
                  <PromotionsTab
                    promotions={data.promotions}
                    saving={saving}
                    onSave={(p) => run(m.savePromotion.mutateAsync(p), "Promoção salva.").catch(() => {})}
                    onDelete={(id) => run(m.deletePromotion.mutateAsync({ id }), "Promoção excluída.").catch(() => {})}
                  />
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Admin;
