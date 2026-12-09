import Card from "../ui/Card"
import PageHeader from "../ui/PageHeader"

const AboutMe = () => (
  <>
    <PageHeader title="About Me" />
    <Card className="max-w-2xl p-5 md:p-6">
      <p className="text-[15px] text-muted">Put something here</p>
    </Card>
  </>
)

export default AboutMe;
