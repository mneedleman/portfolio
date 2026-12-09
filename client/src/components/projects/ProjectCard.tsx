import { Link } from "react-router";
import type { ProjectItem } from "../../data/projects";
import Badge from "../ui/Badge";
import Card from "../ui/Card";

const ProjectCard = ({ name, context, description, highlights, tech, link, site, dates }: ProjectItem) => (
  <Card className="flex h-full flex-col gap-3 p-5">
    <div>
      <h2 className="text-lg font-semibold tracking-tight">{name}</h2>
      {context && <p className="text-sm text-ink/80">{context}</p>}
      <p className="mt-0.5 text-xs text-muted">{dates[0]} – {dates[1]}</p>
    </div>
    <p className="text-sm text-muted">{description}</p>
    {highlights && (
      <ul className="list-disc space-y-1 pl-4 text-sm text-muted marker:text-accent">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    )}
    <div className="mt-auto flex flex-col gap-3 pt-1">
      {tech && (
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Badge key={t} tone="accent">{t}</Badge>
          ))}
        </div>
      )}
      {(site || link) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {site && (
            <Link to={site} className="text-sm font-medium text-accent hover:text-accent-hover hover:underline">
              Visit Site
            </Link>
          )}
          {link && (
            <Link to={link} className="text-sm font-medium text-accent hover:text-accent-hover hover:underline">
              View Project
            </Link>
          )}
        </div>
      )}
    </div>
  </Card>
);

export default ProjectCard;
