import { useState } from 'react'
import './App.css'
import { Card } from './components/Card'
import { FilterBar } from './components/FilterBar'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { nextStatus } from './types'
import type { Filter, Task } from './types'

const initialTasks: Task[] = [
  { id: 1, title: 'Installer Node.js v22', status: 'completed', priority: 'P1' },
  { id: 2, title: 'Lire la doc de useState', status: 'active', priority: 'P2' },
  { id: 3, title: 'Terminer le TP1', status: 'todo', priority: 'P1' },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [filter, setFilter] = useState<Filter>('all')

  const visibleTasks = tasks.filter((task) =>
    filter === 'all' ? true : task.status === filter,
  )
  const remainingTasks = tasks.filter((task) => task.status !== 'completed').length

  function addTask(title: string) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title, status: 'todo', priority: 'P3' },
    ])
  }

  function cycleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, status: nextStatus(task.status) }
          : task,
      ),
    )
  }

  function removeTask(id: number) {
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
          <FilterBar value={filter} onChange={setFilter} />
        </header>

        <Card title="Mes tâches">
          <TaskForm onAdd={addTask} />
          <TaskList
            tasks={visibleTasks}
            onCycle={cycleTask}
            onRemove={removeTask}
          />
        </Card>
      </div>
    </main>
  )
}

export default App
