import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Card, Field, TextInput, TextArea, Toggle, SaveButton } from "./ui";
import type { Promotion } from "../../types";

type Props = {
  promotions: Promotion[];
  saving: boolean;
  onSave: (p: Partial<Promotion> & { title: string }) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
};

export function PromotionsTab({ promotions, saving, onSave, onDelete }: Props) {
  const [draft, setDraft] = useState<Partial<Promotion> & { title: string; description: string; active: boolean; sortOrder: number }>({
    title: "", description: "", active: true, sortOrder: 0,
  });
  const [editing, setEditing] = useState<string | null>(null);

  function edit(p: Promotion) {
    setEditing(p.id);
    setDraft({ ...p });
  }
  function reset() {
    setEditing(null);
    setDraft({ title: "", description: "", active: true, sortOrder: promotions.length + 1 });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card title={editing ? "Editar promoção" : "Nova promoção"} action={editing && <button onClick={reset} className="text-xs font-bold text-white/60 hover:text-white">Cancelar edição</button>}>
        <div className="grid gap-4">
          <Field label="Título"><TextInput value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></Field>
          <Field label="Descrição"><TextArea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></Field>
          <Field label="Ordem"><TextInput type="number" value={draft.sortOrder} onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) || 0 })} /></Field>
          <Toggle label="Ativa no site" checked={draft.active} onChange={(v) => setDraft({ ...draft, active: v })} />
          <div>
            <SaveButton pending={saving} label={editing ? "Salvar promoção" : "Adicionar promoção"} onClick={async () => {
              if (!draft.title.trim()) return;
              await onSave({ ...draft, id: editing ?? undefined });
              reset();
            }} />
          </div>
        </div>
      </Card>

      <Card title="Promoções cadastradas">
        {promotions.length === 0 && <p className="text-sm text-white/50">Nenhuma promoção cadastrada.</p>}
        <ul className="grid gap-3">
          {promotions.slice().sort((a, b) => a.sortOrder - b.sortOrder).map((p) => (
            <li key={p.id} className="flex items-start justify-between gap-3 rounded-xl bg-black/30 border border-white/10 p-4">
              <button className="text-left min-w-0" onClick={() => edit(p)}>
                <span className="block font-bold">{p.title} {!p.active && <span className="text-xs text-white/40">(inativa)</span>}</span>
                <span className="block text-sm text-white/60 truncate">{p.description}</span>
              </button>
              <button aria-label="Excluir promoção" onClick={() => confirm("Excluir esta promoção?") && onDelete(p.id)} className="text-white/50 hover:text-red shrink-0">
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
        <button onClick={reset} className="mt-4 text-sm font-bold text-accent inline-flex items-center gap-1"><Plus size={16} /> Nova promoção</button>
      </Card>
    </div>
  );
}
