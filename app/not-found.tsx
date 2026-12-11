import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf">
      <div>
        <h1>Cette page n'existe pas</h1>
        <p>Le lien est peut-être incomplet. Vérifiez l'adresse ou revenez à l'accueil.</p>
        <Link href="/" className="btn btn-sun">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}
