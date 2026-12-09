import { CONTACT_LINKS } from "../../data/contact"

const Footer = () => (
  <footer className="border-t border-line/70">
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
      <span>© {new Date().getFullYear()} Michael Needleman</span>
      <nav aria-label="Elsewhere" className="flex gap-4">
        {CONTACT_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="font-medium transition-colors hover:text-accent">
            {label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
)

export default Footer
