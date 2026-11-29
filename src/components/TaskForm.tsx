import { useState } from 'react'
import type { FormEvent } from 'react'

type TaskFormProps = {
  onAdd: (title: string) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const isTooLong = title.length > 80

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle || isTooLong) return

    onAdd(cleanTitle)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="task-title">
        Nouvelle tâche
      </label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Nouvelle tâche"
        aria-invalid={isTooLong}
      />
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
