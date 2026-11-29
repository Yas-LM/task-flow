export type Status = 'todo' | 'active' | 'completed'
export type Priority = 'P1' | 'P2' | 'P3'

export type Task = {
  id: number
  title: string
  status: Status
  priority: Priority
}

export type Filter = 'all' | Status

export const statusLabels: Record<Status, string> = {
  todo: 'À faire',
  active: 'En cours',
  completed: 'Terminé',
}

export function nextStatus(status: Status): Status {
  const statuses: Record<Status, Status> = {
    todo: 'active',
    active: 'completed',
    completed: 'todo',
  }
  return statuses[status]
}
