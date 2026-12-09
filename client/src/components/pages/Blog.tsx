import { Link } from "react-router"
import { formatPostDate, POSTS } from "../../data/posts"
import Badge from "../ui/Badge"
import Card from "../ui/Card"
import PageHeader from "../ui/PageHeader"

const Blog = () => (
  <>
    <PageHeader title="Blog" description="Notes on building software." />
    {POSTS.length === 0 ? (
      <Card className="max-w-3xl p-6 text-center text-[15px] text-muted">No posts yet. Check back soon.</Card>
    ) : (
      <div className="flex max-w-3xl flex-col gap-4">
        {POSTS.map(({ slug, title, date, summary, tags, draft }) => (
          <Link key={slug} to={`/blog/${slug}`} className="group block">
            <Card className="p-5 transition-colors group-hover:bg-raised md:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <time dateTime={date.toISOString()}>{formatPostDate(date)}</time>
                {draft && <Badge tone="warn">Draft</Badge>}
              </div>
              <h2 className="mt-1 text-lg font-semibold tracking-tight group-hover:text-accent">{title}</h2>
              {summary && <p className="mt-1 text-sm text-muted">{summary}</p>}
              {tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Badge key={tag} tone="accent">{tag}</Badge>
                  ))}
                </div>
              )}
            </Card>
          </Link>
        ))}
      </div>
    )}
  </>
)

export default Blog;
