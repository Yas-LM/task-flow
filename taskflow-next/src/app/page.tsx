import Link from "next/link";
import { getProjects } from "@/lib/data";

export default async function Home() {
  const projects = await getProjects();

  return (
    <main className="content-page">
      <div className="page-heading">
        <h1>Projets</h1>
      </div>
      <div className="project-grid">
        {projects.map((project) => {
          const tasks = project.tasks ?? [];
          const completed = tasks.filter((task) => task.status === "completed").length;

          return (
            <Link className="project-card" href={`/projects/${project.id}`} key={project.id}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <strong>{completed} / {tasks.length} tâche(s) terminée(s)</strong>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
