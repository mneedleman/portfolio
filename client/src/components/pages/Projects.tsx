import { PROJECTS } from "../../data/projects";
import ProjectCard from "../projects/ProjectCard";
import PageHeader from "../ui/PageHeader";

const Projects = () => (
  <>
    <PageHeader title="Projects" />
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </div>
  </>
);
export default Projects;
