import DemoForm from "@/components/DemoForm";
import type { Metadata } from "next";

export const metadata: Metadata = {title: "Contact", description: "Contactez l'association Les Passeurs d'Avenir à Chambray-lès-Tours." };

export default function Page() {
  return (
    <>
<main id="contact">
<section className="band dark">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Contact</p>
<h1>Nous contacter</h1>
<p className="lede" style={{marginTop:"24px",color:"#D3DAE5"}}>Une question, l'envie de vous engager ou de soutenir l'association ? Écrivez-nous.</p>
<ul className="coord">
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="2"/></svg><span>4 rue de la Charproie<br />37170 Chambray-lès-Tours</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg><a href="tel:+33247222038" style={{textDecoration:"none"}}>02 47 22 20 38</a></li>
</ul>
<div className="soc"><a href="https://www.instagram.com/" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a><a href="https://www.facebook.com/" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" fill="currentColor"/></svg></a></div>
</div>
<DemoForm id="f-contact">
<div className="f"><label htmlFor="c-prenom">Prénom</label><input id="c-prenom" name="prenom" autoComplete="given-name" required /></div>
<div className="f"><label htmlFor="c-nom">Nom</label><input id="c-nom" name="nom" autoComplete="family-name" required /></div>
<div className="f full"><label htmlFor="c-sit">Vous êtes</label><select id="c-sit" name="situation" required><option value="">Choisir</option><option>Un jeune intéressé par le programme</option><option>Un futur mentor</option><option>Un donateur ou adhérent</option><option>Une entreprise ou une fondation</option><option>Un professionnel de l'ASE</option><option>Autre</option></select></div>
<div className="f"><label htmlFor="c-mail">E-mail</label><input id="c-mail" name="email" type="email" autoComplete="email" required /></div>
<div className="f"><label htmlFor="c-tel">Téléphone <small>(facultatif)</small></label><input id="c-tel" name="tel" type="tel" autoComplete="tel" /></div>
<div className="f full"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" required></textarea></div>
<div className="full"><button className="btn b-navy" type="submit" style={{background:"var(--navy)",color:"#F4F5EF"}}>Envoyer le message</button></div>
</DemoForm>
</div>
</section>
</main>
    </>
  );
}
