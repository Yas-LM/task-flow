import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProjects } from '../api'
import type { Project } from '../types'

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getProjects()
      .then((data) => active && setProjects(data))
      .catch(() => active && setError('Impossible de charger les projets. Vérifiez que l’API est démarrée sur le port 3001.'))
      .finally(() => active && setLoading(false))

    return () => { active = false }
  }, [])

  if (loading) return <p className="loading-state">Chargement des projets…</p>
  if (error) return <p className="error-state" role="alert">{error}</p>

  return (
    <section>
      <div className="page-heading">
        <h1>Projets</h1>
        <Link className="primary-button" to="/projects/new">+ Nouveau projet</Link>
      </div>

      <div className="project-grid">
        {projects.map((project) => {
          const tasks = project.tasks ?? []
          const completed = tasks.filter((task) => task.status === 'completed').length

          return (
            <Link className="project-card" key={project.id} to={`/projects/${project.id}`}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <strong>{completed} / {tasks.length} tâche(s) terminée(s)</strong>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
