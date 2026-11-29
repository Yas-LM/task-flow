"use client";

import { useState } from "react";
import type { Task, TaskStatus } from "@/lib/types";

const filters: { value: "all" | TaskStatus; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "todo", label: "À faire" },
  { value: "active", label: "En cours" },
  { value: "completed", label: "Terminées" },
];

const statusLabels: Record<TaskStatus, string> = {
  todo: "À faire",
  active: "En cours",
  completed: "Terminé",
};

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const [filter, setFilter] = useState<"all" | TaskStatus>("all");
  const visibleTasks = tasks.filter((task) => filter === "all" || task.status === filter);

  return (
    <section className="project-task-card" aria-label="Tâches">
      <div className="card-header">
        <h2>Tâches</h2>
        <nav className="filters" aria-label="Filtrer les tâches">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              className={filter === item.value ? "filter active" : "filter"}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {visibleTasks.length === 0 ? (
        <p className="empty-state">Aucune tâche à afficher.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li className="task" key={task.id}>
              <div className="task-main">
                <span className={`status status-${task.status}`}>{statusLabels[task.status]}</span>
                <span className={task.status === "completed" ? "task-title completed" : "task-title"}>{task.title}</span>
              </div>
              <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
