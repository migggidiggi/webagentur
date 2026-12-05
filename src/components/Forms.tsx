"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { asText, kinds, validate, type Inquiry, type Kind } from "@/lib/validate";
import { industries } from "@/config/content";
import { site } from "@/config/site";
import { Title } from "./fx";

type State = "idle" | "busy" | "done" | "unconfigured" | "rate" | "error";

function useSend(kind: Kind) {
  const [state, setState] = useState<State>("idle");
  const send = async (data: Inquiry, website2: string) => {
    setState("busy");
    try {
      const r = await fetch("/api/anfrage.php", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, data, website2 }) });
      setState(r.ok ? "done" : r.status === 503 ? "unconfigured" : r.status === 429 ? "rate" : "error");
    } catch { setState("error"); }
  };
  return { state, send, reset: () => setState("idle") };
}

function Status({ state, kind, data }: { state: State; kind: Kind; data: Inquiry }) {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(kinds[kind].title)}&body=${encodeURIComponent(asText(data))}`;
  return <div role="status">{(state === "unconfigured" || state === "error" || state === "rate") && <div className="mt-5 border-l-4 border-current pl-4">
    <p>{state === "rate" ? "Zu viele Versuche. Bitte warte ein paar Minuten." : state === "unconfigured" ? "Nicht gesendet: Der Online-Versand ist noch nicht eingerichtet." : "Nicht gesendet: Beim Übermitteln ist ein Fehler aufgetreten."}</p>
    <a href={mail} className="mt-1 inline-block py-2 font-semibold underline">Stattdessen als E-Mail öffnen</a></div>}</div>;
}

const Done = ({ text }: { text: string }) => <div role="status" className="enter flex flex-col items-start gap-4 py-10"><span className="grid size-14 place-items-center rounded-full bg-blue text-white"><Check /></span><h3 className="text-3xl font-medium">Anfrage gesendet.</h3><p>{text}</p></div>;
const Trap = () => <input name="website2" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />;

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; error?: string };
function Field({ id, label, error, ...p }: FieldProps) {
  return <div><label htmlFor={id} className="text-sm opacity-80">{label}</label>
    <input {...p} id={id} className="field" maxLength={300} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} />
    {error && <p id={`${id}-e`} className="mt-1 text-sm font-semibold">{error}</p>}</div>;
}

export function Analysis() {
  const { state, send } = useSend("analyse");
  const [errors, setErrors] = useState<Inquiry>({});
  const [data, setData] = useState<Inquiry>({});
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Inquiry;
    const r = validate("analyse", raw);
    setErrors(r.errors); setData(r.data);
    const first = Object.keys(r.errors)[0];
    if (first) document.getElementById(`a-${first}`)?.focus();
    else send(r.data, raw.website2);
  };
  const f = (name: string, label: string, extra: InputHTMLAttributes<HTMLInputElement> = {}) => <Field id={`a-${name}`} name={name} label={label} error={errors[name]} {...extra} />;
  return <section id="analyse" className="relative bg-coal"><div className="grid lg:grid-cols-2">
    <div className="relative min-h-[55svh] overflow-hidden"><div data-speed="7" className="absolute -inset-y-[10%] inset-x-0"><Image src="/fotos/elektro-2.jpg" alt="Fachperson prüft eine Schaltanlage" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /></div><div className="absolute inset-0 bg-[linear-gradient(transparent_30%,#111111)] lg:bg-[linear-gradient(90deg,transparent_55%,#111111)]" /></div>
    <div className="section px-5 sm:px-12 lg:pr-[max(2rem,calc((100vw-86rem)/2))]">
      <p className="eyebrow text-silver">Website-Analyse</p>
      <Title className="mt-6 !text-[clamp(2.4rem,4.6vw,4.6rem)]">Ist deine Website noch *zeitgemäss?*</Title><p className="lead mt-6 text-mute">Wir schauen sie uns persönlich an und sagen dir ehrlich, wo sie steht. Kostenlos und unverbindlich.</p>
      <ul className="mt-10 border-t border-line">{[["Design", "Wirkt der Auftritt aktuell und glaubwürdig?"], ["Benutzerfreundlichkeit", "Finden Besucher schnell, was sie suchen?"], ["Geschwindigkeit", "Wie rasch ist die Seite benutzbar?"], ["Mobile Darstellung", "Funktioniert alles auf dem Smartphone?"], ["SEO", "Verstehen Suchmaschinen deine Inhalte?"]].map(([a, b]) => <li key={a} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[13rem_1fr]"><span>{a}</span><span className="text-mute">{b}</span></li>)}</ul>
      <p className="mt-5 text-sm text-mute">Keine automatische Sofortauswertung: Die Beurteilung macht ein Mensch und meldet sich per E-Mail.</p>
      <div className="mt-12">{state === "done" ? <Done text="Wir melden uns per E-Mail mit unserer Einschätzung." /> : <form noValidate onSubmit={submit} className="relative grid gap-6">
        {f("url", "Bestehende Website-URL", { placeholder: "www.deine-firma.ch", inputMode: "url", autoComplete: "url", required: true })}
        {f("firma", "Firmenname", { autoComplete: "organization", required: true })}
        {f("email", "E-Mail-Adresse", { type: "email", autoComplete: "email", required: true })}
        {f("telefon", "Telefonnummer (optional)", { type: "tel", autoComplete: "tel" })}
        <Trap />
        <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Wird gesendet …" : "Kostenlose Website-Analyse anfragen"}</button>
        <p className="text-sm text-mute">Deine Angaben verwenden wir nur für diese Anfrage. <a href="/datenschutz" className="underline">Datenschutz</a></p>
        <Status state={state} kind="analyse" data={data} />
      </form>}</div>
    </div>
  </div></section>;
}

const steps: { key: string; title: string; options?: string[]; multi?: boolean }[] = [
  { key: "bedarf", title: "Was benötigst du?", options: ["Neue Website", "Website-Redesign", "Online-Shop", "Landingpage", "Sonstiges"] },
  { key: "branche", title: "In welcher Branche bist du?", options: [...industries.map((i) => i.name), "Andere Branche"] },
  { key: "funktionen", title: "Welche Funktionen wünschst du?", multi: true, options: ["Kontaktformular", "Terminbuchung", "Online-Shop", "Bildergalerie", "Mehrsprachigkeit", "Suchmaschinen-Optimierung", "Inhalte selbst bearbeiten", "Noch unklar"] },
  { key: "budget", title: "Welches Budget hast du?", options: ["Unter CHF 500", "CHF 500–1'000", "CHF 1'000–2'000", "CHF 2'000+", "Noch unklar"] },
  { key: "kontakt", title: "Wie erreichen wir dich?" },
];

export function Configurator() {
  const { state, send, reset } = useSend("projekt");
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Inquiry>({});
  const [errors, setErrors] = useState<Inquiry>({});
  const focusLegend = useRef(false);
  const trap = useRef<HTMLDivElement>(null);
  const s = steps[step];
  const picked = (data[s.key] ?? "").split(", ").filter(Boolean);
  const set = (k: string, v: string) => { setData((d) => ({ ...d, [k]: v })); setErrors((e) => ({ ...e, [k]: "" })); if (state !== "idle") reset(); };
  const go = (n: number) => { focusLegend.current = true; setStep(n); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (state === "busy") return;
    const r = validate("projekt", data);
    if (step < 4) { if (r.errors[s.key]) setErrors({ [s.key]: "Bitte wähle eine Option." }); else go(step + 1); return; }
    setErrors(r.errors);
    const first = Object.keys(r.errors)[0];
    if (first) { const idx = steps.findIndex((x) => x.key === first); if (idx >= 0) go(idx); else document.getElementById(`p-${first}`)?.focus(); return; }
    send(r.data, trap.current?.querySelector("input")?.value ?? "");
  };
  const f = (name: string, label: string, extra: InputHTMLAttributes<HTMLInputElement> = {}) => <Field id={`p-${name}`} name={name} label={label} error={errors[name]} value={data[name] ?? ""} onChange={(e) => set(name, e.target.value)} {...extra} />;

  return <section id="kontakt" className="section bg-coal"><div className="wrap grid12 gap-y-14">
    <div className="col-span-12 lg:col-span-5"><div className="lg:sticky lg:top-32"><p className="eyebrow text-silver">Konfigurator</p><Title className="mt-6">Starte dein *Projekt.*</Title><p className="lead mt-6 text-mute">Fünf kurze Schritte. Danach melden wir uns für das kostenlose Erstgespräch.</p></div></div>
    <div className="col-span-12 lg:col-span-6 lg:col-start-7">
    {state === "done" ? <Done text="Wir melden uns bei dir für das Erstgespräch." /> : <form noValidate onSubmit={submit} className="relative">
      <div className="flex justify-between text-sm text-mute"><span aria-live="polite">Schritt {step + 1} von 5</span><span>{step * 20} % erledigt</span></div>
      <div role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={100} aria-valuenow={step * 20} className="mt-3 h-px bg-white/15"><motion.div className="h-px bg-blue shadow-[0_0_0_.5px_#315cff]" initial={false} animate={{ width: `${(step + 1) * 20}%` }} transition={{ duration: .5 }} /></div>
      <div className="min-h-[26rem] pt-10"><AnimatePresence mode="wait" initial={false}><motion.fieldset key={s.key} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .25 }} className="min-w-0">
        <legend tabIndex={-1} ref={(el) => { if (el && focusLegend.current) { focusLegend.current = false; el.focus({ preventScroll: true }); } }} className="mb-8 text-2xl font-semibold outline-none sm:text-3xl">{s.title}</legend>
        {s.options ? <div className="grid gap-3 sm:grid-cols-2">{s.options.map((o) => { const on = s.multi ? picked.includes(o) : data[s.key] === o; return <label key={o} className={`relative flex min-h-14 cursor-pointer items-center justify-between gap-3 border px-5 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-soft ${on ? "border-paper bg-paper text-ink" : "border-line hover:border-silver"}`}>
          <input type={s.multi ? "checkbox" : "radio"} name={s.key} className="sr-only" checked={on} onChange={() => set(s.key, s.multi ? (on ? picked.filter((p) => p !== o) : [...picked, o]).join(", ") : o)} />{o}{on && <Check size={18} />}</label>; })}</div>
          : <div className="grid gap-6 sm:grid-cols-2">{f("name", "Name", { autoComplete: "name" })}{f("firma", "Firma (optional)", { autoComplete: "organization" })}{f("email", "E-Mail-Adresse", { type: "email", autoComplete: "email" })}{f("telefon", "Telefon (optional)", { type: "tel", autoComplete: "tel" })}
            <div className="sm:col-span-2"><label htmlFor="p-beschreibung" className="text-sm opacity-80">Projektbeschreibung</label><textarea id="p-beschreibung" rows={4} maxLength={3000} className="field" placeholder="Was macht deine Firma, und was soll die Website bringen?" value={data.beschreibung ?? ""} onChange={(e) => set("beschreibung", e.target.value)} aria-invalid={!!errors.beschreibung} aria-describedby={errors.beschreibung ? "p-beschreibung-e" : undefined} />{errors.beschreibung && <p id="p-beschreibung-e" className="mt-1 text-sm font-semibold">{errors.beschreibung}</p>}</div></div>}
        {s.options && errors[s.key] && <p role="alert" className="mt-4 text-[#ff9a8f]">{errors[s.key]}</p>}
      </motion.fieldset></AnimatePresence></div>
      <div ref={trap}><Trap /></div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6">
        <button type="button" onClick={() => go(step - 1)} className={`btn btn-line ${step ? "" : "invisible"}`}><ArrowLeft size={18} /> Zurück</button>
        <button className="btn" disabled={state === "busy"}>{step < 4 ? "Weiter" : state === "busy" ? "Wird gesendet …" : "Anfrage senden"} <ArrowRight size={18} /></button>
      </div>
      {step === 4 && <p className="mt-4 text-sm text-mute">Deine Angaben verwenden wir nur für diese Anfrage. <a href="/datenschutz" className="underline">Datenschutz</a></p>}
      <Status state={state} kind="projekt" data={data} />
    </form>}
    </div>
  </div></section>;
}
