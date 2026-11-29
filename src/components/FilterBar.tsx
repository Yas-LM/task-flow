import type { Filter } from '../types'

type FilterBarProps = {
  value: Filter
  onChange: (filter: Filter) => void
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'active', label: 'En cours' },
  { value: 'completed', label: 'Terminé' },
]

export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <nav className="filters" aria-label="Filtrer les tâches">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={value === filter.value ? 'filter active' : 'filter'}
          aria-pressed={value === filter.value}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  )
}
