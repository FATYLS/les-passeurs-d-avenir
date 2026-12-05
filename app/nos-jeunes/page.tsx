import ScrollToButton from "@/components/ScrollToButton";
import DemoForm from "@/components/DemoForm";
import CtaBand from "@/components/CtaBand";
import type { Metadata } from "next";

export const metadata: Metadata = {title: "Nos jeunes", description: "Critères, étapes et candidature au programme d'accompagnement des Passeurs d'Avenir." };

export default function Page() {
  return (
    <>
<main id="jeunes">
<section className="band dark">
<div className="wrap phero">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Nos jeunes</p>
<h1>Vous avez 18 ans et des études à mener ? <em>On avance avec vous.</em></h1>
<p className="lede">Un logement, un mentor, une aide pour les démarches et pour la vie d'adulte : le programme est fait pour les jeunes qui sortent de l'Aide sociale à l'enfance et veulent réussir leurs études.</p>
<div className="btns"><ScrollToButton target="f-jeune" className="btn b-lime">Je candidate</ScrollToButton></div></div>
<div className="frame"><img src="/img/logement.jpg" alt="Deux jeunes femmes emménagent avec des cartons" width="460" height="400" style={{aspectRatio:"1/1"}} /><svg className="sw draw" viewBox="0 0 420 200" aria-hidden="true"><use href="#sw"/></svg></div>
</div>
</section>
<section className="band">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Les critères</p><h2>Le programme est fait pour vous si…</h2></div>
<ul className="ticks" style={{marginTop:"0"}}>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Vous êtes majeur et sortez des dispositifs de l'Aide sociale à l'enfance.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Vous êtes volontaire et souhaitez être accompagné.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Vous poursuivez des études.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Vous êtes motivé, actif et engagé dans votre parcours.</li>
</ul>
</div>
</section>
<section className="band" style={{paddingTop:"0"}}>
<div className="wrap">
<p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Les étapes</p><h2>Comment ça se passe</h2>
<ol className="steps">
<li><b>Vous candidatez</b><span className="muted">En ligne, avec le formulaire ci-dessous.</span></li>
<li><b>On se rencontre</b><span className="muted">Un échange pour faire connaissance et parler de votre projet.</span></li>
<li><b>Vous intégrez le programme</b><span className="muted">Logement, mentor, conseiller et animateur se mettent en place.</span></li>
<li><b>Vous gagnez en autonomie</b><span className="muted">Pas à pas, jusqu'à voler de vos propres ailes.</span></li>
</ol>
<p className="muted" style={{marginTop:"20px",fontSize:"14px"}}>Étapes indicatives, à préciser avec l'association.</p>
</div>
</section>
<section className="band" style={{paddingTop:"0"}}>
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Candidature</p><h2>Parlez-nous de vous</h2>
<p className="muted lede" style={{marginTop:"18px"}}>Pas besoin d'un dossier parfait : dites-nous où vous en êtes, on s'occupe de la suite avec vous.</p></div>
<DemoForm id="f-jeune">
<div className="f"><label htmlFor="j-prenom">Prénom</label><input id="j-prenom" name="prenom" autoComplete="given-name" required /></div>
<div className="f"><label htmlFor="j-nom">Nom</label><input id="j-nom" name="nom" autoComplete="family-name" required /></div>
<div className="f"><label htmlFor="j-mail">E-mail</label><input id="j-mail" name="email" type="email" autoComplete="email" required /></div>
<div className="f"><label htmlFor="j-tel">Téléphone</label><input id="j-tel" name="tel" type="tel" autoComplete="tel" required /></div>
<div className="f"><label htmlFor="j-etudes">Études en cours</label><input id="j-etudes" name="etudes" placeholder="BTS, licence, CAP…" required /></div>
<div className="f"><label htmlFor="j-sit">Votre situation</label><select id="j-sit" name="situation" required><option value="">Choisir</option><option>Encore pris en charge par l'ASE</option><option>Sorti de l'ASE depuis peu</option><option>Autre situation</option></select></div>
<div className="f full"><label htmlFor="j-msg">Votre projet, vos besoins</label><textarea id="j-msg" name="message" required></textarea></div>
<label className="cb full"><input type="checkbox" id="j-ok" required />J'accepte que mes informations soient utilisées pour traiter ma candidature.</label>
<div className="full"><button className="btn b-lime" type="submit">Envoyer ma candidature</button></div>
</DemoForm>
</div>
</section>
</main>
<CtaBand />
    </>
  );
}
