import Card from "../ui/Card"
import PageHeader from "../ui/PageHeader"

/*
 * The planned About Me page, commented out until its content is written (see todos.md).
 * To turn it on: replace the placeholder component at the bottom of this file with this one,
 * then uncomment the About Me route in App.tsx and the nav item in Header.tsx.

import { Link } from "react-router"
import LinkButton from "../ui/LinkButton"

const HOW_I_WORK = [
  {
    title: "Mentoring",
    body: "I mentored a junior developer through regular 1:1s and supported their promotion within 8 months, and I led two intern teams at The Beehive Software.",
  },
  {
    title: "Paying down tech debt",
    body: "At Lawmatics I led efforts to reduce tech debt and introduced development practices that made iteration faster and safer.",
  },
  {
    title: "Making things reliable",
    body: "At RoadRunner I added clear error messages and partial successes to bulk replacements, tripling how many get done each month.",
  },
  {
    title: "Owning features end to end",
    body: "From the database and Rails services to the React UI, I like taking a feature from idea to shipped.",
  },
]

const TIMELINE = [
  { dates: "Aug 2025 – Nov 2026", title: "Full Stack Software Engineer II", place: "RoadRunner Recycling" },
  { dates: "Apr 2022 – Oct 2024", title: "Full Stack Software Engineer", place: "Lawmatics" },
  { dates: "Aug 2021 – Apr 2022", title: "Full Stack Software Developer", place: "The Beehive Software" },
  { dates: "Jun 2021", title: "B.S. in Computer Science", place: "Drexel University" },
  { dates: "Sep 2019 – Mar 2020", title: "Full Stack Software Developer Intern", place: "QuotaPath" },
  { dates: "Sep 2017 – Mar 2018", title: "Frontend Software Developer Intern", place: "Red Queen Gaming" },
]

const SectionHeading = ({ title }: { title: string }) => (
  <h2 className="mb-4 text-xl font-semibold tracking-tight">{title}</h2>
)

const AboutMe = () => (
  <div className="flex flex-col gap-12 md:gap-16">
    <section className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
      <img
        src="/headshot.jpg"
        alt="Michael Needleman"
        className="h-40 w-40 shrink-0 rounded-2xl border border-line object-cover shadow-card"
      />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">About Me</h1>
        <div className="mt-4 flex max-w-2xl flex-col gap-4 text-[15px] text-muted">
          <p>TODO: How I got into software.</p>
          <p>TODO: The kind of work I enjoy most.</p>
          <p>TODO: What I'm looking for next.</p>
        </div>
      </div>
    </section>

    <section>
      <SectionHeading title="How I work" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {HOW_I_WORK.map(({ title, body }) => (
          <Card key={title} className="p-5">
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </Card>
        ))}
      </div>
    </section>

    <section>
      <SectionHeading title="Timeline" />
      <Card className="p-5 md:p-6">
        <ol className="relative flex flex-col gap-6 border-l border-line pl-6">
          {TIMELINE.map(({ dates, title, place }) => (
            <li key={title + place} className="relative">
              <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" />
              <p className="text-xs text-muted">{dates}</p>
              <p className="font-medium">{title}</p>
              <p className="text-sm text-muted">{place}</p>
            </li>
          ))}
        </ol>
      </Card>
    </section>

    <section>
      <SectionHeading title="Outside of work" />
      <Card className="p-5 md:p-6">
        <p className="max-w-2xl text-[15px] text-muted">
          TODO: A few lines about hobbies and interests. Housemate started as a way to make sharing a
          home easier: <Link to="https://app.housemate.info" className="font-medium text-accent hover:underline">try it out</Link>.
        </p>
      </Card>
    </section>

    <Card className="flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">Want to work together?</h2>
        <p className="text-sm text-muted">I'd love to hear from you.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <LinkButton to="/contact">Contact Me</LinkButton>
        <a
          href="/MichaelNeedleman_Resume.pdf"
          download
          className="inline-flex h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 text-[15px] font-medium text-ink transition-colors hover:bg-raised"
        >
          Download Résumé
        </a>
      </div>
    </Card>
  </div>
)
*/

// Placeholder until the page above is ready. Not linked from anywhere while the route is commented out.
const AboutMe = () => (
  <>
    <PageHeader title="About Me" />
    <Card className="max-w-2xl p-5 md:p-6">
      <p className="text-[15px] text-muted">Put something here</p>
    </Card>
  </>
)

export default AboutMe;
