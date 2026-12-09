import { Link, NavLink } from "react-router"
import { cn } from "../../utils/cn"

const NAV_ITEMS = [
  { to: "/home", label: "Home" },
  // Hidden until the About Me page is ready (see todos.md)
  // { to: "/about", label: "About Me" },
  { to: "/blog", label: "Blog" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
]

const Mark = () => (
  <span
    aria-hidden
    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-sm font-semibold text-accent-ink"
  >
    MN
  </span>
)

const Header = () => (
  <header className="sticky top-0 z-20 border-b border-line/70 bg-canvas/85 backdrop-blur-lg">
    <div className="mx-auto flex h-16 w-full max-w-5xl items-center gap-4 px-4 sm:px-6 md:h-20 lg:px-10">
      <Link to="/home" className="inline-flex shrink-0 items-center gap-2.5" aria-label="Home">
        <Mark />
        <span className="hidden text-lg font-semibold tracking-tight sm:inline">Michael Needleman</span>
      </Link>
      <nav aria-label="Primary" className="ml-auto flex items-center gap-0.5 overflow-x-auto">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "rounded-xl px-3 py-2 text-[15px] font-medium whitespace-nowrap transition-colors",
                isActive ? "bg-accent-soft text-accent-soft-ink" : "text-muted hover:bg-raised hover:text-ink"
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
)

export default Header
