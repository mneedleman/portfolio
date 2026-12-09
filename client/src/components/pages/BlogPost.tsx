import { ArrowLeftIcon } from "@radix-ui/react-icons"
import { Link, useParams } from "react-router"
import { findPost, formatPostDate } from "../../data/posts"
import Markdown from "../blog/Markdown"
import Badge from "../ui/Badge"
import PageHeader from "../ui/PageHeader"

const BackLink = () => (
  <Link
    to="/blog"
    className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
  >
    <ArrowLeftIcon /> All posts
  </Link>
)

const BlogPost = () => {
  const { slug } = useParams()
  const post = findPost(slug)

  if (!post) {
    return (
      <>
        <BackLink />
        <PageHeader title="Post not found" description="That post doesn't exist or has been removed." />
      </>
    )
  }

  return (
    <article className="max-w-3xl">
      <BackLink />
      <header className="mb-8 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <time dateTime={post.date.toISOString()}>{formatPostDate(post.date)}</time>
          {post.draft && <Badge tone="warn">Draft</Badge>}
        </div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{post.title}</h1>
        {post.summary && <p className="mt-3 text-[17px] text-muted">{post.summary}</p>}
        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge key={tag} tone="accent">{tag}</Badge>
            ))}
          </div>
        )}
      </header>
      <Markdown>{post.body}</Markdown>
    </article>
  )
}

export default BlogPost
