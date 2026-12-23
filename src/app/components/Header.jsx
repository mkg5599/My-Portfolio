const links = [
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

const Header = () => (
  <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-6">
    <a href="#top" className="font-semibold">
      Manoj
    </a>
    <nav aria-label="Main">
      <ul className="flex gap-4 text-sm text-neutral-600 dark:text-neutral-400 sm:gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-block py-2 hover:text-neutral-950 dark:hover:text-white"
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
