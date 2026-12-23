import { profile } from "../content";

const links = [
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

const Header = () => (
  <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-6">
    <a href="#top" className="py-2 font-semibold">
      {profile.name}
    </a>
    <nav aria-label="Main">
      <ul className="flex gap-4 sm:gap-7">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-block py-2 underline-offset-4 hover:underline"
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Header;
