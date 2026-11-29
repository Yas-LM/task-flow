import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createTask, deleteTask, getProject, updateTaskStatus } from '../api'
import { nextStatus } from '../types'
import type { Priority, Project, Task } from '../types'
import { Status } from '../components/Status'

export function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('P2')
  const [filter, setFilter] = useState<'all' | Task['status']>('all')

  useEffect(() => {
    let active = true

    if (!id) {
      setNotFound(true)
      setLoading(false)
      return
    }

    getProject(id)
      .then((data) => {
        if (!active) return
        setProject(data)
        setTasks(data.tasks ?? [])
      })
      .catch((caught: unknown) => {
        if (!active) return
        if (caught instanceof Error && caught.message.includes('404')) setNotFound(true)
        else setError('Impossible de charger ce projet.')
      })
      .finally(() => active && setLoading(false))

    return () => { active = false }
  }, [id])

  async function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!id || !cleanTitle) return

    try {
      const created = await createTask(id, cleanTitle, priority)
      setTasks((current) => [...current, created])
      setTitle('')
    } catch {
      setError('Impossible d’ajouter la tâche.')
    }
  }

  async function cycleTask(task: Task) {
    const status = nextStatus(task.status)
    try {
      const updated = await updateTaskStatus(task.id, status)
      setTasks((current) => current.map((item) => item.id === task.id ? updated : item))
    } catch {
      setError('Impossible de modifier cette tâche.')
    }
  }

  async function removeTask(taskId: string) {
    try {
      await deleteTask(taskId)
      setTasks((current) => current.filter((task) => task.id !== taskId))
    } catch {
      setError('Impossible de supprimer cette tâche.')
    }
  }

  if (loading) return <p className="loading-state">Chargement du projet…</p>
  if (notFound) {
    return (
      <section className="not-found">
        <h1>Page introuvable</h1>
        <p>Cette page ou ce projet n’existe pas.</p>
        <Link to="/projects">Retour aux projets</Link>
      </section>
    )
  }

  if (error) return <p className="error-state" role="alert">{error}</p>
  if (!project) return null

  const visibleTasks = tasks.filter((task) => filter === 'all' || task.status === filter)

  return (
    <section>
      <Link className="back-link" to="/projects">← Tous les projets</Link>
      <h1>{project.name}</h1>
      <p className="project-description">{project.description}</p>

      <section className="task-card project-task-card">
        <div className="card-header">
          <h2>Tâches</h2>
          <div className="filters">
            {(['all', 'todo', 'active', 'completed'] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={filter === value ? 'filter active' : 'filter'}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {value === 'all' ? 'Toutes' : value === 'todo' ? 'À faire' : value === 'active' ? 'En cours' : 'Terminées'}
              </button>
            ))}
          </div>
        </div>

        <form className="task-form project-task-form" onSubmit={addTask}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nouvelle tâche"
          />
          <select value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
            <option value="P1">Haute</option>
            <option value="P2">Moyenne</option>
            <option value="P3">Basse</option>
          </select>
          <button type="submit" disabled={!title.trim()}>Ajouter</button>
        </form>

        {visibleTasks.length === 0 ? (
          <p className="empty-state">Aucune tâche à afficher.</p>
        ) : (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li className="task" key={task.id}>
                <div className="task-main">
                  <button type="button" onClick={() => cycleTask(task)}><Status status={task.status} /></button>
                  <span className={task.status === 'completed' ? 'task-title completed' : 'task-title'}>{task.title}</span>
                </div>
                <div className="task-actions">
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                  <button type="button" className="delete-button" onClick={() => removeTask(task.id)} aria-label={`Supprimer ${task.title}`}>×</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  )
}
