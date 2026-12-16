"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy"); setErrors({}); setFormError("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (res.ok) { setState("done"); return; }
      setErrors(data.fields ?? {}); setFormError(data.error ?? "Something went wrong.");
    } catch { setFormError("Network problem. Please try again."); }
    setState("idle");
  }
  if (state === "done")
    return <div className="border-t border-b border-line py-10"><p className="display text-4xl">Thank you.</p><p className="lede mt-3">We&apos;ve received your message and will be in touch shortly.</p></div>;

  const err = (k: string) => errors[k] ? <p className="text-xs text-red-800 mt-1.5" role="alert">{errors[k]}</p> : null;
  return (
    <form onSubmit={submit} className="grid gap-5" noValidate>
      <div><label className="label" htmlFor="c-name">Name</label><input id="c-name" name="name" className="field" autoComplete="name" aria-invalid={!!errors.name} />{err("name")}</div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="c-phone">Mobile number</label><input id="c-phone" name="phone" type="tel" inputMode="numeric" className="field" aria-invalid={!!errors.phone} />{err("phone")}</div>
        <div><label className="label" htmlFor="c-email">Email (optional)</label><input id="c-email" name="email" type="email" className="field" aria-invalid={!!errors.email} />{err("email")}</div>
      </div>
      <div><label className="label" htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" rows={5} className="field" aria-invalid={!!errors.message} />{err("message")}</div>
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {formError && <p className="border border-red-300 bg-red-50 text-red-900 text-sm p-3" role="alert">{formError}</p>}
      <button className="btn btn-dark justify-self-start" disabled={state === "busy"}>{state === "busy" ? <><Loader2 size={16} className="animate-spin" aria-hidden /> Sending</> : "Send message"}</button>
    </form>
  );
}
