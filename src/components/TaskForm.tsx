import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Priority } from '../types'

type TaskFormProps = {
  onAdd: (title: string, priority: Priority) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('P2')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  const isTooLong = title.length > 80

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle || isTooLong) return

    onAdd(cleanTitle, priority)
    setTitle('')
    inputRef.current?.focus()
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="task-title">
        Nouvelle tâche
      </label>
      <input
        ref={inputRef}
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Nouvelle tâche"
        aria-invalid={isTooLong}
      />
      <select
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(event.target.value as Priority)}
        aria-label="Priorité"
      >
        <option value="P1">Haute</option>
        <option value="P2">Moyenne</option>
        <option value="P3">Basse</option>
      </select>
      <button type="submit" disabled={!title.trim() || isTooLong}>
        Ajouter
      </button>
      {isTooLong && (
        <p className="task-error" role="alert">
          Le titre ne doit pas dépasser 80 caractères.
        </p>
      )}
    </form>
  )
}
