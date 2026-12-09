import type { PropsWithChildren } from "react"
import { Link, type To } from "react-router"
import { cn } from "../../utils/cn"

type Variant = "primary" | "secondary"

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover shadow-card",
  secondary: "bg-surface text-ink border border-line hover:bg-raised",
}

type Props = {
  to: To
  variant?: Variant
  className?: string
}

/** A link styled like Housemate's buttons */
const LinkButton = ({ to, variant = "primary", className, children }: PropsWithChildren<Props>) => (
  <Link
    to={to}
    className={cn(
      "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-medium whitespace-nowrap",
      "transition-colors duration-150 active:scale-[0.98]",
      variants[variant],
      className
    )}
  >
    {children}
  </Link>
)

export default LinkButton
