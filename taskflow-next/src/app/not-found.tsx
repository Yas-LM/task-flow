import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page introuvable</h1>
      <p>Cette page ou ce projet n’existe pas.</p>
      <Link href="/">Retour aux projets</Link>
    </main>
  );
}
