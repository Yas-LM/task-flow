import { statusLabels } from '../types'
import type { TaskStatus } from '../types'

export function Status({ status }: { status: TaskStatus }) {
  return <span className={`status status-${status}`}>{statusLabels[status]}</span>
}
