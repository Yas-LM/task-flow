import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Task = {
  id: number
  title: string
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed'

const initialTasks: Task[] = [
  { id: 1, title: 'Préparer le wireframe', completed: true },
  { id: 2, title: 'Coder la liste des tâches', completed: false },
  { id: 3, title: 'Revoir les composants React', completed: false },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const remainingTasks = tasks.filter((task) => !task.completed).length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title: cleanTitle, completed: false },
    ])
    setTitle('')
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    )
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">TaskFlow · TP1</p>
          <h1>Mes tâches</h1>
        </div>
        <p className="task-count" aria-live="polite">
          {remainingTasks} restante{remainingTasks > 1 ? 's' : ''}
        </p>
      </header>

      <form className="task-form" onSubmit={addTask}>
        <label htmlFor="task-title">Nouvelle tâche</label>
        <div className="task-form-row">
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ajouter une tâche"
          />
          <button type="submit">Ajouter</button>
        </div>
      </form>

      <div className="filters" aria-label="Filtrer les tâches">
        {(['all', 'active', 'completed'] as Filter[]).map((option) => (
          <button
            key={option}
            type="button"
            className={filter === option ? 'filter active' : 'filter'}
            onClick={() => setFilter(option)}
          >
            {option === 'all'
              ? 'Toutes'
              : option === 'active'
                ? 'En cours'
                : 'Terminées'}
          </button>
        ))}
      </div>

      <ul className="task-list">
        {visibleTasks.map((task) => (
          <li className={task.completed ? 'task completed' : 'task'} key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.title}</span>
            </label>
            <button
              type="button"
              className="delete-button"
              onClick={() => deleteTask(task.id)}
              aria-label={`Supprimer ${task.title}`}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      {visibleTasks.length === 0 && (
        <p className="empty-state">Aucune tâche dans cette vue.</p>
      )}
    </main>
  )
}

export default App
