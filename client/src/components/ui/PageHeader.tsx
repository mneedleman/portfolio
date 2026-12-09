type Props = {
  title: string
  description?: string
}

const PageHeader = ({ title, description }: Props) => (
  <div className="mb-6 md:mb-8">
    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
    {description && <p className="mt-1 text-[15px] text-muted">{description}</p>}
  </div>
)

export default PageHeader
