import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap center">
      <h1>Page introuvable</h1>
      <p className="muted">Ce lien ne mène à aucune boutique.</p>
      <Link href="/" className="cta inline">Retour à l'accueil</Link>
    </main>
  );
}
