import { useState, type ChangeEvent, type ReactNode } from "react";
import { Loader2, Upload, X } from "lucide-react";
import { uploadImage } from "../../queries/admin";

export const inputCls =
  "w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent";

export function Card({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="card-surface rounded-2xl p-5 md:p-6 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h3 className="text-lg font-extrabold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-white/40 mt-1">{hint}</span>}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputCls} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${inputCls} min-h-[96px]`} />;
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-3 text-sm font-semibold"
    >
      <span className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-green" : "bg-white/20"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

export function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <input type="color" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-12 rounded-lg bg-transparent border border-white/10 cursor-pointer" />
        <TextInput value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </Field>
  );
}

/** Edits a list stored as one item per line. Items with a "|" split into two fields. */
export function linesToText(items: Array<string | { title: string; description?: string; subtitle?: string }>, pair?: "description" | "subtitle") {
  return items
    .map((i) => (typeof i === "string" ? i : pair ? `${i.title} | ${(pair === "description" ? i.description : i.subtitle) ?? ""}` : i.title))
    .join("\n");
}

export function textToLines(text: string) {
  return text.split("\n").map((l) => l.trim()).filter(Boolean);
}

export function textToPairs(text: string, key: "description" | "subtitle") {
  return textToLines(text).map((l) => {
    const [title, ...rest] = l.split("|");
    return { title: title.trim(), [key]: rest.join("|").trim() } as { title: string; description?: string; subtitle?: string };
  });
}

export function ImageUpload({ value, onChange, label = "Imagem" }: { value: string | null | undefined; onChange: (url: string | null) => void; label?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha no upload");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Field label={label}>
      <div className="flex items-center gap-4">
        <div className="h-24 w-24 shrink-0 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden">
          {value ? <img src={value} alt="" className="h-full w-full object-contain" /> : <span className="text-xs text-white/40">Sem imagem</span>}
        </div>
        <div className="flex flex-col gap-2">
          <label className="btn-ring rounded-full px-4 py-2 text-sm font-bold inline-flex items-center gap-2 cursor-pointer w-fit">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            {busy ? "Enviando…" : "Enviar imagem"}
            <input type="file" aria-label={label} accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={onFile} disabled={busy} />
          </label>
          {value && (
            <button type="button" onClick={() => onChange(null)} className="text-xs text-white/60 hover:text-white inline-flex items-center gap-1 w-fit">
              <X size={14} /> Remover imagem
            </button>
          )}
          {error && <span className="text-xs text-red">{error}</span>}
        </div>
      </div>
    </Field>
  );
}

export function SaveButton({ pending, onClick, label = "Salvar alterações", disabled = false }: { pending: boolean; onClick: () => void; label?: string; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={pending || disabled} className="btn-gold rounded-full px-6 py-3 font-extrabold inline-flex items-center gap-2 disabled:opacity-60">
      {pending && <Loader2 size={16} className="animate-spin" />}
      {label}
    </button>
  );
}
