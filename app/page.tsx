import Link from "next/link";
import DemoForm from "@/components/DemoForm";
import type { Metadata } from "next";

export const metadata: Metadata = {description: "Les Passeurs d'Avenir accompagnent les jeunes majeurs volontaires sortant de l'Aide sociale à l'enfance et poursuivant leurs études, vers l'autonomie." };

export default function Page() {
  return (
    <>
<main id="accueil">
<section className="hb" id="hero">
<img src="/img/hero.jpg" alt="" data-par="0.22" />
<svg className="sw2" viewBox="0 0 420 200" aria-hidden="true"><path className="drawp" d="M8 150C70 70 160 22 232 46c56 19 52 96 8 104-40 7-52-58-6-86 52-31 146-30 168 32 16 46-26 80-62 50" fill="none" stroke="#A9CC34" strokeWidth="6" strokeLinecap="round"/></svg>
<div className="wrap in-hero" style={{paddingInline:"max(5vw,16px)",maxWidth:"none"}}>
<p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Association d'accompagnement vers l'autonomie</p>
<h1>Un toit, des soutiens, <em>un avenir.</em></h1>
<p className="lede">Nous accompagnons les jeunes majeurs volontaires qui sortent de l'Aide sociale à l'enfance et poursuivent leurs études, vers l'autonomie, sans rupture brutale de soutien.</p>
<div className="btns"><Link className="btn b-lime" href="/nous-soutenir">Nous soutenir</Link><Link className="btn b-line" href="/nos-mentors">Devenir mentor</Link></div>
</div>
</section>
<div className="mq" aria-hidden="true"><div><span>Un toit</span><svg><use href="#st"/></svg><span>Des soutiens</span><svg><use href="#st"/></svg><span>Un avenir</span><svg><use href="#st"/></svg><span>Un toit</span><svg><use href="#st"/></svg><span>Des soutiens</span><svg><use href="#st"/></svg><span>Un avenir</span><svg><use href="#st"/></svg><span>Un toit</span><svg><use href="#st"/></svg><span>Des soutiens</span><svg><use href="#st"/></svg><span>Un avenir</span><svg><use href="#st"/></svg><span>Un toit</span><svg><use href="#st"/></svg><span>Des soutiens</span><svg><use href="#st"/></svg><span>Un avenir</span><svg><use href="#st"/></svg></div></div>


<section className="band" style={{position:"relative"}}>
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>La mission que l'on se donne</p>
<h2>Le passage des 18 ans peut être <em style={{color:"inherit"}}>générateur d'angoisse</em> : la disparition des soutiens bienveillants, présents au quotidien.</h2></div>
<div className="txt">
<p>Face à ce constat, l'association Les Passeurs d'Avenir souhaite offrir des opportunités d'accompagnement sécurisant à de jeunes majeurs volontaires poursuivant des études et sortant des dispositifs de prise en charge des mineurs de l'Aide sociale à l'enfance.</p>
<p className="muted">Les jeunes choisis pour participer à ce programme seront demandeurs, motivés, animés par une envie de réussir : actifs et engagés.</p>
<Link className="link" href="/la-mission">Découvrir la mission<svg aria-hidden="true"><use href="#arr"/></svg></Link>
</div>
</div>
<svg className="spiral" viewBox="0 0 120 120" aria-hidden="true"><path className="scrollp" d="M60 60c0-6 9-6 9 0 0 10-17 10-17 0 0-15 26-15 26 0 0 20-35 20-35 0 0-25 44-25 44 0 0 30-53 30-53 0" fill="none" stroke="#A9CC34" strokeWidth="5" strokeLinecap="round"/></svg>
</section>


<section className="band" style={{paddingTop:"0"}}>
<div className="wrap prop">
<div><p className="kick" style={{color:"var(--lime)"}}><svg aria-hidden="true"><use href="#st"/></svg>Notre proposition</p>
<h2>Accompagner les jeunes qui ont l'ambition de <em>poursuivre des études</em>, et en ont les capacités.</h2>
<p className="lede" style={{marginTop:"24px",color:"#D3DAE5"}}>Avec le soutien des associations de terrain, nous créons un cadre stable pour réussir : logement, mentorat, accompagnement administratif et apprentissage de l'autonomie.</p></div>
<div className="ph"><img src="/img/lecteur.jpg" alt="Un jeune homme lit, assis près d'une baie vitrée" data-par="-0.08" loading="lazy" /></div>
</div>
</section>


<section className="hs" id="hs">
<div className="hs-stick">
<div className="hs-head head"><div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>L'accompagnement</p><h2>Les accompagner avec quatre aides concrètes</h2></div>
<p className="muted lede">Un dispositif complet pensé pour sécuriser chaque étape vers la vie d'adulte autonome.</p></div>
<div className="hs-track" id="hs-track">
<article className="aid"><div className="im"><img src="/img/logement.jpg" alt="Deux jeunes femmes emménagent avec des cartons" loading="lazy" /></div><div><span className="n">01</span><h3>Aide au logement</h3><p className="muted">Mise à disposition de deux appartements en co-living à Tours ou en première couronne.</p><Link className="link" href="/nos-jeunes">En savoir plus<svg aria-hidden="true"><use href="#arr"/></svg></Link></div></article>
<article className="aid"><div className="im"><img src="/img/mentorat.jpg" alt="Une mentore accompagne une étudiante qui travaille" loading="lazy" /></div><div><span className="n">02</span><h3>Un mentorat individualisé</h3><p className="muted">Un mentor dédié pour chaque jeune, présent et bienveillant tout au long du parcours.</p><Link className="link" href="/nos-mentors">En savoir plus<svg aria-hidden="true"><use href="#arr"/></svg></Link></div></article>
<article className="aid"><div className="im"><img src="/img/administratif.jpg" alt="Une main remplit un document administratif" loading="lazy" /></div><div><span className="n">03</span><h3>Une aide administrative</h3><p className="muted">Un conseiller économique et social pour épauler les jeunes dans toutes leurs démarches.</p><Link className="link" href="/la-mission">En savoir plus<svg aria-hidden="true"><use href="#arr"/></svg></Link></div></article>
<article className="aid"><div className="im"><img src="/img/autonomie.jpg" alt="Un jeune homme avec un sac à dos entre dans un bâtiment" loading="lazy" /></div><div><span className="n">04</span><h3>Une aide à l'autonomie</h3><p className="muted">Un animateur passe régulièrement dans les appartements pour l'apprentissage de la vie d'adulte.</p><Link className="link" href="/la-mission">En savoir plus<svg aria-hidden="true"><use href="#arr"/></svg></Link></div></article>
</div>
<div className="hs-bar" aria-hidden="true"><i id="hs-bar"></i></div>
</div>
</section>


<section className="band">
<div className="wrap">
<div style={{textAlign:"center"}}><p className="kick" style={{justifyContent:"center"}}><svg aria-hidden="true"><use href="#st"/></svg>La gouvernance</p><h2>Celles et ceux qui portent le projet</h2></div>
<div className="gov">
<article className="gc"><span className="av" aria-hidden="true">DL</span><span className="role">Président</span><h3>Dominique Lavallée</h3><blockquote>« Président du fonds de dotation Villadim Solidarités, j'ai souhaité cette association pour accompagner les jeunes pour lesquels la sortie de l'aide sociale à l'enfance est souvent si brutale. »</blockquote></article>
<article className="gc"><span className="av empty" aria-hidden="true">?</span><span className="role">Fonction à compléter</span><h3>Nom à compléter</h3><p className="muted">Photo, rôle et quelques mots sur son engagement.</p></article>
<article className="gc"><span className="av empty" aria-hidden="true">?</span><span className="role">Fonction à compléter</span><h3>Nom à compléter</h3><p className="muted">Photo, rôle et quelques mots sur son engagement.</p></article>
</div>
</div>
</section>


<section className="band tmb">
<div className="wrap">
<div className="head"><div><p className="kick"><svg aria-hidden="true" style={{color:"var(--navy)"}}><use href="#st"/></svg>Témoignages</p><h2>Leurs mots valent tous les discours</h2>
<p style={{marginTop:"16px",fontSize:"19px",maxWidth:"46ch"}}>Jeunes accompagnés, mentors : ils racontent ce que change un vrai soutien au bon moment.</p></div>
<div className="cnav"><button type="button" id="c-prev" aria-label="Témoignage précédent"><svg><use href="#arr"/></svg></button><button type="button" id="c-next" aria-label="Témoignage suivant"><svg><use href="#arr"/></svg></button></div></div>
<div className="car" id="car" tabIndex={0} aria-label="Témoignages">
<figure className="tm" style={{margin:"0"}}><blockquote>« Avoir un toit et quelqu'un qui croit en moi, ça a tout changé. J'ai pu me concentrer sur mes études au lieu de survivre au jour le jour. »</blockquote><figcaption className="who"><img src="/img/lea.jpg" alt="" loading="lazy" /><span><b>Léa, 19 ans</b><span className="muted">Étudiante accompagnée</span></span></figcaption></figure>
<figure className="tm" style={{margin:"0"}}><blockquote>« Mon mentor m'a aidé à reprendre confiance et à construire un vrai projet. Aujourd'hui je sais où je vais. »</blockquote><figcaption className="who"><img src="/img/yanis.jpg" alt="" loading="lazy" /><span><b>Yanis, 20 ans</b><span className="muted">En alternance</span></span></figcaption></figure>
<figure className="tm" style={{margin:"0"}}><blockquote>« Être mentor, c'est donner un peu de son temps et recevoir énormément en retour. Une expérience humaine forte. »</blockquote><figcaption className="who"><img src="/img/mentore.jpg" alt="" loading="lazy" /><span><b>Une mentore</b><span className="muted">Bénévole</span></span></figcaption></figure>
</div>
</div>
</section>

<section className="band dark" id="h-contact">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Contact</p>
<h2>Nous contacter</h2>
<p className="lede" style={{marginTop:"20px",color:"#D3DAE5"}}>Une question, l'envie de vous engager ou de soutenir l'association ? Écrivez-nous.</p>
<ul className="coord">
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="2"/></svg><span>4 rue de la Charproie<br />37170 Chambray-lès-Tours</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg><a href="tel:+33247222038" style={{textDecoration:"none"}}>02 47 22 20 38</a></li>
</ul></div>
<DemoForm id="f-home">
<div className="f"><label htmlFor="h-prenom">Prénom</label><input id="h-prenom" name="prenom" autoComplete="given-name" required /></div>
<div className="f"><label htmlFor="h-nom">Nom de famille</label><input id="h-nom" name="nom" autoComplete="family-name" required /></div>
<div className="f full"><label htmlFor="h-sit">Situation</label><select id="h-sit" name="situation" required><option value="">Sélectionner une option</option><option>Un jeune intéressé par le programme</option><option>Un futur mentor</option><option>Un donateur ou adhérent</option><option>Une entreprise ou une fondation</option><option>Autre</option></select></div>
<div className="f"><label htmlFor="h-tel">Téléphone <small>(facultatif)</small></label><input id="h-tel" name="tel" type="tel" autoComplete="tel" /></div>
<div className="f"><label htmlFor="h-mail">E-mail</label><input id="h-mail" name="email" type="email" autoComplete="email" required /></div>
<div className="f full"><label htmlFor="h-msg">Message</label><textarea id="h-msg" name="message" required></textarea></div>
<div className="full"><button className="btn b-navy" type="submit" style={{background:"var(--navy)",color:"#F4F5EF"}}>Envoyer le message</button></div>
</DemoForm>
</div>
</section>
</main>
    </>
  );
}
