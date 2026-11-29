import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data";
import { TaskBoard } from "@/components/TaskBoard";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) notFound();

  return (
    <main className="content-page">
      <Link className="back-link" href="/">← Tous les projets</Link>
      <h1>{project.name}</h1>
      <p className="project-description">{project.description}</p>
      <TaskBoard tasks={project.tasks ?? []} />
    </main>
  );
}
