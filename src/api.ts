import type { Project, Task, TaskStatus } from './types'

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`Erreur API (${response.status})`)
  }

  return response.json() as Promise<T>
}

export function getProjects(): Promise<Project[]> {
  return request<Project[]>('/projects?_embed=tasks')
}

export function getProject(id: string): Promise<Project> {
  return request<Project>(`/projects/${id}?_embed=tasks`)
}

export function createProject(name: string, description: string): Promise<Project> {
  return request<Project>('/projects', {
    method: 'POST',
    body: JSON.stringify({
      id: name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name,
      description,
      createdAt: new Date().toISOString().slice(0, 10),
    }),
  })
}

export function createTask(projectId: string, title: string, priority: Task['priority']): Promise<Task> {
  return request<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify({ projectId, title, status: 'todo', priority }),
  })
}

export function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  return request<Task>(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export function deleteTask(id: string): Promise<void> {
  return request<void>(`/tasks/${id}`, { method: 'DELETE' })
}
