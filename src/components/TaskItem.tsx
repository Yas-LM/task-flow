import { statusLabels } from '../types'
import type { Task } from '../types'

type TaskItemProps = {
  task: Task
  onCycle: (id: number) => void
  onRemove: (id: number) => void
}

export function TaskItem({ task, onCycle, onRemove }: TaskItemProps) {
  return (
    <li className="task">
      <div className="task-main">
        <button
          type="button"
          className={`status status-${task.status}`}
          onClick={() => onCycle(task.id)}
          title="Changer le statut"
        >
          {statusLabels[task.status]}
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
          onClick={() => onRemove(task.id)}
          aria-label={`Supprimer ${task.title}`}
        >
          ×
        </button>
      </div>
    </li>
  )
}
