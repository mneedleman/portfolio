import { Link } from "react-router";
import Card from "../ui/Card";
import PageHeader from "../ui/PageHeader";

type ItemProps = {
  label: string;
  href: string;
  value: string;
}

const Item = ({ label, href, value }: ItemProps) => (
  <Link
    to={href}
    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-raised"
  >
    <span className="text-sm text-muted">{label}</span>
    <span className="truncate text-[15px] font-medium text-accent">{value}</span>
  </Link>
);

const Contact = () => {
  return (
    <>
      <PageHeader
        title="Contact Me"
        description="Feel free to reach out via email or connect with me on social media!"
      />
      <Card className="max-w-xl divide-y divide-line overflow-hidden">
        <Item
          label="Email"
          href="mailto:michael.needleman01@gmail.com"
          value="michael.needleman01@gmail.com"
        />
        <Item
          label="LinkedIn"
          href="https://www.linkedin.com/in/michaelneedleman1/"
          value="Michael Needleman"
        />
        <Item
          label="GitHub"
          href="https://github.com/mneedleman"
          value="mneedleman"
        />
      </Card>
    </>
  );
}
export default Contact;
