import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="band cta">
      <div className="wrap">
        <h2>Vous partagez notre mission ?</h2>
        <p>Rejoignez les Passeurs d&apos;Avenir comme membre, mentor ou soutien.</p>
        <div className="btns">
          <Link className="btn b-navy" href="/nous-soutenir">
            Nous soutenir
          </Link>
          <Link className="btn b-line" href="/contact">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
