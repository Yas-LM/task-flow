import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>Page introuvable</h1>
      <p>Cette page ou ce projet n’existe pas.</p>
      <Link to="/projects">Retour aux projets</Link>
    </section>
  )
}
