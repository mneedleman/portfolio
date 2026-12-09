import { CONTACT_LINKS, type ContactLink } from "../../data/contact";
import { Link } from "react-router";
import Card from "../ui/Card";
import PageHeader from "../ui/PageHeader";

const Item = ({ label, href, value }: ContactLink) => (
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
        {CONTACT_LINKS.map((link) => (
          <Item key={link.label} {...link} />
        ))}
      </Card>
    </>
  );
}
export default Contact;
