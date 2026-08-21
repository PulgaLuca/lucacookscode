"use client";
import { FormEvent } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/data/site";
export function ContactForm({ subject }: { subject?: string }) {
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const data = new FormData(event.currentTarget); const name = String(data.get("name") ?? ""); const message = String(data.get("message") ?? ""); const mailSubject = subject ? `About: ${subject}` : "Are you cooking Luca? Hi!"; window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(`Ciao Luca,\n\n${message}\n\n— ${name}`)}`; }
  return <form className="contact-form" onSubmit={submit}><label>Name<input name="name" required placeholder="Yo name?" /></label><label>Message<textarea name="message" required rows={4} placeholder="Write here your curious crazy message…" /></label><button className="button primary" type="submit">Open email <Send size={17} /></button></form>;
}
