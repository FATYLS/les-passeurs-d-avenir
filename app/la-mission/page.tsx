import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import type { Metadata } from "next";

export const metadata: Metadata = {title: "La mission", description: "Ne laisser personne seul au passage à la majorité : le constat, nos convictions et le public accompagné." };

export default function Page() {
  return (
    <>
<main id="mission">
<section className="band dark">
<div className="wrap phero">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>La mission</p>
<h1>Ne laisser personne <em>seul</em> au passage à la majorité.</h1>
<p className="lede">Avec le soutien des associations de terrain, nous créons un cadre stable pour réussir : logement, mentorat, accompagnement administratif et apprentissage de l'autonomie.</p></div>
<div className="frame wide"><img src="/img/groupe.jpg" alt="Des jeunes travaillent ensemble autour d'une grande table" width="1052" height="980" /><svg className="sw draw" viewBox="0 0 420 200" aria-hidden="true"><use href="#sw"/></svg></div>
</div>
</section>
<section className="band">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Le constat</p><h2>Le passage des 18 ans peut être générateur d'angoisse.</h2></div>
<div className="txt">
<p>Du jour au lendemain, l'accompagnement qui structurait le quotidien s'arrête. Les jeunes majeurs doivent alors gérer seuls leur logement, leurs études, leurs démarches administratives et leur vie quotidienne, souvent sans filet familial sur lequel s'appuyer.</p>
<p>Cette rupture brutale fragilise des parcours pourtant prometteurs, au moment précis où un peu de stabilité ferait toute la différence.</p>
<blockquote className="pull">« Faire le pont, pour que la majorité ne soit pas une rupture mais un nouvel élan. »</blockquote>
</div>
</div>
</section>
<section className="band dark">
<div className="wrap split">
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Notre mission</p><h2>Offrir un accompagnement <em>sécurisant</em> vers l'autonomie.</h2></div>
<p className="lede" style={{color:"#D3DAE5"}}>L'association Les Passeurs d'Avenir souhaite offrir des opportunités d'accompagnement sécurisant à de jeunes majeurs volontaires poursuivant des études et sortant des dispositifs de prise en charge des mineurs de l'Aide sociale à l'enfance. Avec le soutien des associations de terrain, nous créons les conditions de la réussite.</p>
</div>
</section>
<section className="band">
<div className="wrap">
<p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Nos convictions</p><h2>Ce qui guide chacune de nos actions</h2>
<div className="cards3">
<article className="cv"><svg aria-hidden="true"><use href="#st"/></svg><h3>La bienveillance d'abord</h3><p className="muted">Un accompagnement humain, fait de présence et d'écoute. Le soutien et l'empathie sont les bases de la relation que nous construisons avec chaque jeune.</p></article>
<article className="cv"><svg aria-hidden="true"><use href="#st"/></svg><h3>L'ambition partagée</h3><p className="muted">Nous accompagnons des jeunes qui ont l'envie de poursuivre des études, et en ont les capacités : demandeurs, motivés, actifs et engagés dans leur réussite.</p></article>
<article className="cv"><svg aria-hidden="true"><use href="#st"/></svg><h3>L'autonomie pour horizon</h3><p className="muted">Tout est pensé pour que chaque jeune apprenne, pas à pas, à voler de ses propres ailes. Notre rôle est d'être un appui transitoire, jamais une dépendance.</p></article>
</div>
</div>
</section>
<section className="band" style={{paddingTop:"0"}}>
<div className="wrap split" style={{alignItems:"center"}}>
<img src="/img/groupe.jpg" alt="" style={{borderRadius:"32px",aspectRatio:"1/1",objectFit:"cover",width:"100%"}} loading="lazy" />
<div><p className="kick"><svg aria-hidden="true"><use href="#st"/></svg>Pour qui ?</p><h2>Des jeunes volontaires, prêts à s'engager.</h2>
<p className="muted" style={{marginTop:"18px",fontSize:"18px"}}>Les jeunes choisis pour participer au programme partagent une même énergie : l'envie de construire leur avenir.</p>
<ul className="ticks">
<li><svg aria-hidden="true"><use href="#chk"/></svg>Jeunes majeurs sortant des dispositifs de l'Aide sociale à l'enfance.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Volontaires et demandeurs d'un accompagnement.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Poursuivant des études, avec les capacités pour réussir.</li>
<li><svg aria-hidden="true"><use href="#chk"/></svg>Motivés, actifs et engagés dans leur parcours.</li>
</ul>
<div className="btns"><Link className="btn b-navy" href="/nos-jeunes" style={{background:"var(--ink)",color:"var(--bg)"}}>Candidater au programme</Link></div></div>
</div>
</section>
</main>
<CtaBand />
    </>
  );
}
