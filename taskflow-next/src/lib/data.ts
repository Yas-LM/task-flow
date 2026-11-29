import db from "../../db.json";
import type { Project, Task } from "./types";

export async function getProjects(): Promise<Project[]> {
  return db.projects.map((project) => ({
    ...project,
    tasks: db.tasks.filter((task) => task.projectId === project.id) as Task[],
  })) as Project[];
}

export async function getProject(id: string): Promise<Project | undefined> {
  const project = db.projects.find((item) => item.id === id);
  if (!project) return undefined;

  return {
    ...project,
    tasks: db.tasks.filter((task) => task.projectId === id) as Task[],
  } as Project;
}
