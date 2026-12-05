import DonationWidget from "@/components/DonationWidget";
import Link from "next/link";
import ScrollToButton from "@/components/ScrollToButton";
import CtaBand from "@/components/CtaBand";
import type { Metadata } from "next";

export const metadata: Metadata = {title: "Nous soutenir", description: "Don, mentorat, adhésion, parrainage : soutenez Les Passeurs d'Avenir." };

export default function Page() {
  return (
    <>
<main id="soutenir">
<section className="band dark">
<div className="wrap phero" style={{alignItems:"start"}}>
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Nous soutenir</p>
<h1>Chacun s'engage <em>à sa mesure.</em></h1>
<p className="lede">Un don, du temps, une adhésion, un partenariat : chaque soutien aide un jeune à franchir le cap de la majorité sans perdre pied.</p></div>
<DonationWidget />
</div>
</section>
<section className="band">
<div className="wrap">
<p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Toutes les façons de s'engager</p><h2>Donner, accompagner, adhérer, s'associer</h2>
<div className="ways">
<article className="cv"><h3>Faire un don</h3><p className="muted">Ponctuel ou mensuel, il finance le logement et l'accompagnement des jeunes.</p><ScrollToButton target="don" className="link" style={{background:"none",borderWidth:"0 0 2px",font:"inherit",fontWeight:"600",color:"inherit",cursor:"pointer"}}>Donner<svg aria-hidden="true"><use href="#arr"/></svg></ScrollToButton></article>
<article className="cv"><h3>Devenir mentor</h3><p className="muted">Offrir un peu de son temps pour accompagner un jeune tout au long de son parcours.</p><Link className="link" href="/nos-mentors">Candidater<svg aria-hidden="true"><use href="#arr"/></svg></Link></article>
<article className="cv"><h3>Adhérer</h3><p className="muted">Devenir membre de l'association et soutenir son projet dans la durée.</p><Link className="link" href="/contact">Nous écrire<svg aria-hidden="true"><use href="#arr"/></svg></Link></article>
<article className="cv"><h3>Parrainer</h3><p className="muted">Entreprises, fondations, bailleurs : mécénat, partenariat ou mise à disposition de ressources.</p><Link className="link" href="/contact">Nous écrire<svg aria-hidden="true"><use href="#arr"/></svg></Link></article>
</div>
</div>
</section>
</main>
<CtaBand />
    </>
  );
}
