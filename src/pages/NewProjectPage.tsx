import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProject } from '../api'

export function NewProjectPage() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const nameError = submitted && name.trim().length < 3

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (name.trim().length < 3) return

    setSubmitting(true)
    try {
      const project = await createProject(name.trim(), description.trim())
      navigate(`/projects/${project.id}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="form-page">
      <h1>Nouveau projet</h1>
      <form onSubmit={submit}>
        <label htmlFor="project-name">Nom du projet</label>
        <input
          id="project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={nameError}
        />
        {nameError && <p className="field-error">Le nom doit contenir au moins 3 caractères.</p>}

        <label htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          value={description}
          maxLength={200}
          onChange={(event) => setDescription(event.target.value)}
        />
        <div className="field-counter">{description.length} / 200</div>

        <button className="primary-button" type="submit" disabled={submitting}>
          Créer le projet
        </button>
      </form>
    </section>
  )
}
