
import type { Metadata } from "next";

export const metadata: Metadata = {title: "Mentions légales", description: "Mentions légales et politique de confidentialité des Passeurs d'Avenir." };

export default function Page() {
  return (
    <>
<main id="mentions">
<section className="band">
<div className="wrap" style={{maxWidth:"780px",display:"grid",gap:"22px"}}>
<h1 style={{fontSize:"clamp(36px,5vw,56px)"}}>Mentions légales et politique de confidentialité</h1>
<h2 style={{fontSize:"28px",marginTop:"16px"}}>Éditeur du site</h2>
<p>Les Passeurs d'Avenir, 4 rue de la Charproie, 37170 Chambray-lès-Tours. Téléphone : 02 47 22 20 38.</p>
<p className="muted">Numéro RNA : à compléter. Directeur ou directrice de la publication : à compléter. Hébergeur : à compléter.</p>
<h2 style={{fontSize:"28px",marginTop:"16px"}}>Données personnelles</h2>
<p>Les informations transmises par les formulaires servent uniquement à répondre à votre demande ou à étudier votre candidature. Elles ne sont ni vendues ni cédées. Vous pouvez demander à les consulter, les corriger ou les supprimer en nous écrivant.</p>
<p className="muted">Durée de conservation et contact du référent données : à compléter.</p>
</div>
</section>
</main>
    </>
  );
}
