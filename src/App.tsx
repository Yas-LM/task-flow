import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Priority = 'P1' | 'P2' | 'P3'
type Status = 'todo' | 'active' | 'completed'

type Task = {
  id: number
  title: string
  status: Status
  priority: Priority
}

type Filter = 'all' | 'todo' | 'active' | 'completed'

const initialTasks: Task[] = [
  { id: 1, title: 'Installer Node.js v22', status: 'completed', priority: 'P1' },
  { id: 2, title: 'Lire la doc de useState', status: 'active', priority: 'P2' },
  { id: 3, title: 'Terminer le TP1', status: 'todo', priority: 'P1' },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const remainingTasks = tasks.filter((task) => task.status !== 'completed').length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'all') return true
    return task.status === filter
  })

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title: cleanTitle, status: 'todo', priority: 'P3' },
    ])
    setTitle('')
  }

  function cycleStatus(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== id) return task

        const nextStatus: Record<Status, Status> = {
          todo: 'active',
          active: 'completed',
          completed: 'todo',
        }
        return { ...task, status: nextStatus[task.status] }
      }),
    )
  }

  function statusLabel(status: Status) {
    if (status === 'todo') return 'À faire'
    if (status === 'active') return 'En cours'
    return 'Terminé'
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    )
  }

  return (
    <main className="app-shell">
      <div className="task-app">
        <header className="app-header">
          <h1>
            TaskFlow <span>{remainingTasks} restante(s)</span>
          </h1>

          <nav className="filters" aria-label="Filtrer les tâches">
            {(['all', 'todo', 'active', 'completed'] as Filter[]).map((option) => (
              <button
                key={option}
                type="button"
                className={filter === option ? 'filter active' : 'filter'}
                onClick={() => setFilter(option)}
              >
                {option === 'all'
                  ? 'Toutes'
                  : option === 'todo'
                    ? 'À faire'
                    : option === 'active'
                      ? 'En cours'
                      : 'Terminées'}
              </button>
            ))}
          </nav>
        </header>

        <section className="task-card" aria-label="Mes tâches">
          <h2>Mes tâches</h2>

          <form className="task-form" onSubmit={addTask}>
            <label className="sr-only" htmlFor="task-title">
              Nouvelle tâche
            </label>
            <input
              id="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Nouvelle tâche"
            />
            <button type="submit">Ajouter</button>
          </form>

          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li className="task" key={task.id}>
                <div className="task-main">
                  <button
                    type="button"
                    className={`status status-${task.status}`}
                    onClick={() => cycleStatus(task.id)}
                    title="Changer le statut"
                  >
                    {statusLabel(task.status)}
                  </button>
                  <span className={task.status === 'completed' ? 'task-title completed' : 'task-title'}>
                    {task.title}
                  </span>
                </div>

                <div className="task-actions">
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Supprimer ${task.title}`}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {visibleTasks.length === 0 && (
            <p className="empty-state">Aucune tâche dans cette vue.</p>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
