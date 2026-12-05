"use client";

import { useState } from "react";

const PRESETS = [20, 50, 100, 200];
const fmt = (v: number) => `${(Math.round(v * 100) / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €`;

export default function DonationWidget() {
  const [amount, setAmount] = useState(50);
  const [other, setOther] = useState("");
  const [monthly, setMonthly] = useState(false);
  const [note, setNote] = useState(false);
  const per = monthly ? " / mois" : "";

  return (
    <form
      className="don"
      id="don"
      aria-label="Faire un don"
      onSubmit={(e) => {
        e.preventDefault();
        setNote(true);
      }}
    >
      <h3>Faire un don</h3>
      <div className="seg" role="group" aria-label="Fréquence">
        <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>
          Une fois
        </button>
        <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>
          Chaque mois
        </button>
      </div>
      <div className="amts" role="group" aria-label="Montant">
        {PRESETS.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={amount === a}
            onClick={() => {
              setAmount(a);
              setOther("");
            }}
          >
            {a} €
          </button>
        ))}
      </div>
      <div className="f">
        <label htmlFor="d-autre">Autre montant (€)</label>
        <input
          id="d-autre"
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          placeholder="Ex. 35"
          value={other}
          onChange={(e) => {
            setOther(e.target.value);
            setAmount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
          }}
        />
      </div>
      <div className="res">
        <span>Après réduction d&apos;impôt de 66 %, votre don vous revient à</span>
        <strong>
          {fmt(amount * 0.34)}
          {per}
        </strong>
      </div>
      <p className="muted" style={{ fontSize: 14, marginTop: -10 }}>
        Si l&apos;association délivre des reçus fiscaux. La réduction s&apos;applique dans la limite de 20 % du revenu imposable.
      </p>
      <button className="btn b-lime" type="submit" disabled={!amount}>
        {amount ? `Donner ${fmt(amount)}${monthly ? " par mois" : ""}` : "Choisir un montant"}
      </button>
      <p className="note" role="status" hidden={!note}>
        Version de démonstration : le paiement en ligne reste à brancher (HelloAsso, Stripe…). Aucun paiement n&apos;a été effectué.
      </p>
    </form>
  );
}
