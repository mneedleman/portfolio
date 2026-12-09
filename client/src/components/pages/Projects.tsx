import Card from "../ui/Card";
import Badge from "../ui/Badge";
import PageHeader from "../ui/PageHeader";
import { Link } from "react-router";

type ProjectItem = {
  name: string;
  /** Where the work was done, e.g. the company or school */
  context?: string;
  description: string;
  highlights?: string[];
  tech?: string[];
  link?: string;
  /** The live site, if there is one */
  site?: string;
  dates: [string, string];
}

// Newest first, by end date ("Present" first); ties go to the later start date
const PROJECTS: ProjectItem[] = [
  {
    name: "Housemate",
    context: "Personal project",
    description: "A shared household app that helps you be a better roommate: recurring chores with due dates, a leftovers tracker with use-by dates, and live updates for everyone you live with.",
    highlights: [
      "Households share chores that repeat on a schedule, with assignees and due-date tracking",
      "Changes appear live for everyone in the household, with reminders sent as push notifications",
      "Installable on phones as a web app",
    ],
    tech: ["Ruby on Rails", "GraphQL", "React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/mneedleman/housemate",
    site: "https://app.housemate.info",
    dates: ["May 2024", "Present"],
  },
  {
    name: "RoadRunner Recycling",
    context: "Full Stack Software Engineer II",
    description: "Customer-facing features for a commercial recycling platform, from the customer portal to service management.",
    highlights: [
      "Led a customer portal invitations system connecting PostgreSQL, Node, and Auth0, cutting wait time for new customer invitations by 85%",
      "Hardened bulk replacements with a Rails annotation system for error messages and partial successes, tripling replacement speed each month",
      "Led the backend rebuild of quick service replacements, shipping a redesigned React UI and a new Rails service that replaced a deprecated legacy system",
      "Mentored a junior developer through 1:1s on code review, system design, and career growth, supporting their promotion within 8 months",
    ],
    tech: ["Ruby on Rails", "React", "PostgreSQL", "Node.js", "Auth0"],
    dates: ["August 2025", "November 2026"],
  },
  {
    name: "Events Discovery",
    context: "Contract work",
    description: "Highlight of some contract work I did for an events discovery platform.",
    dates: ["March 2025", "May 2025"],
  },
  {
    name: "Lawmatics",
    context: "Full Stack Software Engineer",
    description: "Communication and automation features for a legal CRM.",
    highlights: [
      "Built a platform managing over 1.6M email and SMS conversations from one central inbox",
      "Engineered an email system on the Nylas API and webhooks, handling 19.5M emails across 9M threads",
      "Expanded the reminder system with asynchronous messaging in Sidekiq, sending over 600k additional reminders",
      "Overhauled table display and filtering with ElasticSearch across dozens of columns and user-defined fields",
      "Expanded a multi-step Rails sync service to update external platforms automatically",
      "Led efforts to reduce tech debt and introduced development practices for faster, safer iteration",
    ],
    tech: ["Ruby on Rails", "React", "Sidekiq", "ElasticSearch", "Nylas API"],
    dates: ["April 2022", "October 2024"],
  },
  {
    name: "The Beehive Software",
    context: "Full Stack Software Developer",
    description: "Software for restaurants, including MGM Grand's restaurants.",
    highlights: [
      "Designed and built a load-balancing system that coordinates stations' start times and order assignments, helping kitchens manage orders and deliveries",
      "Created a custom rules engine that significantly improved real-time event processing",
      "Built an image processing pipeline that removes unwanted elements from photos",
      "Directed and mentored two intern teams across multiple projects",
    ],
    tech: ["TypeScript", "Express", "Python", "Ruby"],
    dates: ["August 2021", "April 2022"],
  },
  {
    name: "Post Quantum Cryptography",
    context: "Drexel University independent study",
    description: "An exploration of cryptographic algorithms that are resistant to attacks from quantum computers.",
    link: "https://github.com/mneedleman/PostQuantumComputation",
    dates: ["March 2021", "June 2021"],
  },
  {
    name: "Video Penpals",
    context: "Drexel University senior capstone",
    description: "A platform for connecting people through video messages. Users send and receive video messages, fostering connections and communication.",
    link: "https://github.com/Conteo-Inc/conteo",
    dates: ["September 2020", "June 2021"],
  },
  {
    name: "QuotaPath",
    context: "Full Stack Software Developer Intern",
    description: "Work for a commissions tracking platform.",
    highlights: [
      "Overhauled the React registration wizard",
      "Built auto-generated demo accounts, with a Django Admin interface for generating realistic test and demo data",
    ],
    tech: ["React", "Django", "Python"],
    dates: ["September 2019", "March 2020"],
  },
  {
    name: "Event Analyzer & Heatmap",
    context: "Red Queen Gaming, Frontend Developer Intern",
    description: "Expanded a custom applet system with an event analyzer and heatmap display.",
    tech: ["React"],
    dates: ["September 2017", "March 2018"],
  },
];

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
