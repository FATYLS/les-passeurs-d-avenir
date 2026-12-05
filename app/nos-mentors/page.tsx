import ScrollToButton from "@/components/ScrollToButton";
import DemoForm from "@/components/DemoForm";
import CtaBand from "@/components/CtaBand";
import type { Metadata } from "next";

export const metadata: Metadata = {title: "Nos mentors", description: "Devenez mentor d'un jeune accompagné par Les Passeurs d'Avenir." };

export default function Page() {
  return (
    <>
<main id="mentors">
<section className="band dark">
<div className="wrap phero">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Nos mentors</p>
<h1>Être là, <em>au bon moment.</em></h1>
<p className="lede">Chaque jeune accompagné a un mentor dédié, présent et bienveillant tout au long de son parcours. Un peu de votre temps peut changer une trajectoire.</p>
<div className="btns"><ScrollToButton target="f-mentor" className="btn b-lime">Je deviens mentor</ScrollToButton></div></div>
<div className="frame"><img src="/img/mentorat.jpg" alt="Une mentore échange avec une étudiante" width="460" height="400" style={{aspectRatio:"1/1"}} /><svg className="sw draw" viewBox="0 0 420 200" aria-hidden="true"><use href="#sw"/></svg></div>
</div>
</section>
<section className="band">
<div className="wrap">
<p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Le rôle du mentor</p><h2>Un repère stable, à côté de l'équipe</h2>
<div className="roles">
<article className="cv"><h3>Écouter et encourager</h3><p className="muted">Être une présence fiable, disponible pour échanger, rassurer et aider à reprendre confiance.</p></article>
<article className="cv"><h3>Aider à construire un projet</h3><p className="muted">Réfléchir ensemble aux études, à l'orientation, aux premiers pas vers l'emploi.</p></article>
<article className="cv"><h3>Partager son expérience</h3><p className="muted">Transmettre ce que l'on sait de la vie d'adulte, du monde du travail, et ouvrir des portes quand c'est possible.</p></article>
<article className="cv"><h3>Ne jamais être seul</h3><p className="muted">Le conseiller économique et social et l'animateur de l'association restent aux côtés du jeune pour les démarches et le quotidien.</p></article>
</div>
</div>
</section>
<section className="band dark">
<div className="wrap quote">
<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#st"/></svg>
<figure style={{margin:"0"}}><blockquote>« Être mentor, c'est donner un peu de son temps et recevoir énormément en retour. »</blockquote><figcaption><cite>Une mentore bénévole<span>Les Passeurs d'Avenir</span></cite></figcaption></figure>
</div>
</section>
<section className="band">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Candidature</p><h2>Vous souhaitez devenir mentor ?</h2>
<p className="muted lede" style={{marginTop:"18px"}}>Remplissez ce formulaire : l'équipe vous recontacte pour un premier échange et vous présenter le programme.</p></div>
<DemoForm id="f-mentor">
<div className="f"><label htmlFor="m-prenom">Prénom</label><input id="m-prenom" name="prenom" autoComplete="given-name" required /></div>
<div className="f"><label htmlFor="m-nom">Nom</label><input id="m-nom" name="nom" autoComplete="family-name" required /></div>
<div className="f"><label htmlFor="m-mail">E-mail</label><input id="m-mail" name="email" type="email" autoComplete="email" required /></div>
<div className="f"><label htmlFor="m-tel">Téléphone <small>(facultatif)</small></label><input id="m-tel" name="tel" type="tel" autoComplete="tel" /></div>
<div className="f"><label htmlFor="m-ville">Ville</label><input id="m-ville" name="ville" autoComplete="address-level2" required /></div>
<div className="f"><label htmlFor="m-metier">Métier ou secteur</label><input id="m-metier" name="metier" /></div>
<div className="f full"><label htmlFor="m-msg">Pourquoi souhaitez-vous devenir mentor ?</label><textarea id="m-msg" name="message" required></textarea></div>
<label className="cb full"><input type="checkbox" id="m-ok" required />J'accepte que mes informations soient utilisées pour traiter ma candidature.</label>
<div className="full"><button className="btn b-lime" type="submit">Envoyer ma candidature</button></div>
</DemoForm>
</div>
</section>
</main>
<CtaBand />
    </>
  );
}
