import ReactMarkdown, { type Components } from "react-markdown"
import { Link } from "react-router"
import remarkGfm from "remark-gfm"
import { cn } from "../../utils/cn"

type MarkdownProps = { node?: unknown; className?: string }

// react-markdown passes its syntax-tree node as a prop; keep it off the DOM, and merge classes
const withClass = <P extends MarkdownProps>({ node, className, ...rest }: P, base: string) => {
  void node
  return { ...rest, className: cn(base, className) }
}

// Styles for each Markdown element, in the site's design tokens
const components: Components = {
  h1: (props) => <h2 {...withClass(props, "mt-10 mb-3 text-2xl font-semibold tracking-tight")} />,
  h2: (props) => <h2 {...withClass(props, "mt-10 mb-3 text-xl font-semibold tracking-tight")} />,
  h3: (props) => <h3 {...withClass(props, "mt-8 mb-2 text-lg font-semibold tracking-tight")} />,
  p: (props) => <p {...withClass(props, "my-4 leading-7")} />,
  a: ({ href = "", children }) => (
    <Link to={href} className="font-medium text-accent underline-offset-2 hover:text-accent-hover hover:underline">
      {children}
    </Link>
  ),
  ul: (props) => <ul {...withClass(props, "my-4 list-disc space-y-1.5 pl-6 marker:text-accent")} />,
  ol: (props) => <ol {...withClass(props, "my-4 list-decimal space-y-1.5 pl-6 marker:text-muted")} />,
  li: (props) => <li {...withClass(props, "leading-7")} />,
  blockquote: (props) => (
    <blockquote {...withClass(props, "my-6 rounded-r-xl border-l-4 border-accent bg-accent-soft/50 px-4 py-1 text-ink/90")} />
  ),
  hr: () => <hr className="my-10 border-line" />,
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} className="my-6 rounded-2xl border border-line" />,
  // Strips the inline-code chip from code inside a block
  pre: (props) => (
    <pre
      {...withClass(
        props,
        "my-6 overflow-x-auto rounded-xl border border-line bg-raised p-4 text-sm leading-6 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      )}
    />
  ),
  code: (props) => <code {...withClass(props, "rounded-md bg-raised px-1.5 py-0.5 text-[0.9em]")} />,
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table {...withClass(props, "w-full text-left text-sm")} />
    </div>
  ),
  thead: (props) => <thead {...withClass(props, "bg-raised")} />,
  th: (props) => <th {...withClass(props, "px-4 py-2 font-semibold")} />,
  td: (props) => <td {...withClass(props, "border-t border-line px-4 py-2")} />,
}

const Markdown = ({ children }: { children: string }) => (
  <div className="text-[16px] text-ink">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  </div>
)

export default Markdown
