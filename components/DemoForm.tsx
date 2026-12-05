"use client";

import { useState, type FormEvent, type ReactNode } from "react";

/**
 * Formulaire de démonstration : vérifie les champs obligatoires puis affiche un message.
 * Rien n'est envoyé. Pour le brancher, remplacer le contenu de onSubmit par un appel
 * à votre service (Formspree, Resend, route API Next.js…).
 */
export default function DemoForm({ id, children }: { id: string; children: ReactNode }) {
  const [note, setNote] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).find((i) => !i.checkValidity());
    if (bad) {
      const label = form.querySelector(`label[for="${bad.id}"]`)?.childNodes[0]?.textContent?.trim();
      setNote(
        bad.type === "checkbox"
          ? "Il manque une information : merci de cocher la case d’accord."
          : `Il manque une information : le champ « ${label || "requis"} » est à compléter.`
      );
      bad.focus();
      return;
    }
    setNote("Merci ! Version de démonstration : ce formulaire n’est pas encore relié à une boîte mail, rien n’a été envoyé.");
  };

  return (
    <form className="form" id={id} noValidate onSubmit={onSubmit}>
      {children}
      <p className="note" role="status" hidden={!note}>
        {note}
      </p>
    </form>
  );
}
