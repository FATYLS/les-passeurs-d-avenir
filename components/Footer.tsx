import Link from "next/link";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/la-mission", label: "La mission" },
  { href: "/nos-mentors", label: "Nos mentors" },
  { href: "/nos-jeunes", label: "Nos jeunes" },
  { href: "/nous-soutenir", label: "Nous soutenir" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap fgrid">
        <div>
          <img src="/img/logo.png" alt="Les Passeurs d'Avenir" width={160} height={60} style={{ height: 60, width: "auto" }} />
          <p style={{ marginTop: 18, color: "#C6CFDD", maxWidth: "34ch" }}>
            Un toit, des soutiens, un avenir. Association d&apos;accompagnement des jeunes majeurs vers l&apos;autonomie.
          </p>
        </div>
        <nav aria-label="Pied de page">
          <b>Le site</b>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div>
          <b>Nous trouver</b>
          <p>
            4 rue de la Charproie
            <br />
            37170 Chambray-lès-Tours
          </p>
          <p style={{ marginTop: 10 }}>
            <a href="tel:+33247222038" style={{ textDecoration: "none" }}>
              02 47 22 20 38
            </a>
          </p>
        </div>
      </div>
      <div className="wrap bot">
        <span>© {new Date().getFullYear()} Les Passeurs d&apos;Avenir. Tous droits réservés.</span>
        <Link href="/mentions-legales">Mentions légales et politique de confidentialité</Link>
      </div>
    </footer>
  );
}
