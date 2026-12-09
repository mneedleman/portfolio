import { ArrowRightIcon, SewingPinIcon } from "@radix-ui/react-icons"
import type { ReactNode } from "react"
import { Link } from "react-router"
import { FEATURED_PROJECTS } from "../../data/projects"
import { SKILL_GROUPS } from "../../data/skills"
import ProjectCard from "../projects/ProjectCard"
import Badge from "../ui/Badge"
import Card from "../ui/Card"
import LinkButton from "../ui/LinkButton"

const STATS = [
  { value: "19.5M", label: "emails handled by an email system I built" },
  { value: "1.6M", label: "email and SMS conversations managed on one platform" },
  { value: "85%", label: "shorter wait for new customer invitations" },
  { value: "5+", label: "years building full stack products" },
]

const SectionHeading = ({ title, action }: { title: string; action?: ReactNode }) => (
  <div className="mb-4 flex items-end justify-between gap-4">
    <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    {action}
  </div>
)

const Home = () => (
  <div className="flex flex-col gap-12 md:gap-16">
    <section className="pt-4 md:pt-10">
      <p className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted">
        <SewingPinIcon /> San Diego, CA
      </p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Michael Needleman</h1>
      <p className="mt-2 text-xl font-medium text-accent md:text-2xl">Full Stack Software Engineer</p>
      <p className="mt-4 max-w-2xl text-[17px] text-muted">
        I build product features end to end with Ruby on Rails and React, from customer portals
        to messaging systems handling millions of emails.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <LinkButton to="/projects">View Projects</LinkButton>
        <LinkButton to="/contact" variant="secondary">Contact Me</LinkButton>
      </div>
    </section>

    <section aria-label="Highlights" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {STATS.map(({ value, label }) => (
        <Card key={value} className="p-5">
          <p className="text-3xl font-semibold tracking-tight text-accent">{value}</p>
          <p className="mt-1 text-sm text-muted">{label}</p>
        </Card>
      ))}
    </section>

    <section>
      <SectionHeading
        title="Featured projects"
        action={
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover hover:underline"
          >
            See all projects <ArrowRightIcon />
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>

    <section>
      <SectionHeading title="Skills" />
      <Card className="divide-y divide-line">
        {SKILL_GROUPS.map(({ label, skills }) => (
          <div key={label} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-6">
            <h3 className="w-48 shrink-0 text-sm font-medium">{label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
        ))}
      </Card>
    </section>
  </div>
)

export default Home
