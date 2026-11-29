export type TaskStatus = "todo" | "active" | "completed";
export type Priority = "P1" | "P2" | "P3";

export type Task = {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  createdAt?: string;
  tasks?: Task[];
};
