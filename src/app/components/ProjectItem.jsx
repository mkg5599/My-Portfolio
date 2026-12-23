import Image from "next/image";
import Diagram from "./Diagram";

const linkClass =
  "inline-block py-1 font-semibold text-accent underline underline-offset-4 hover:decoration-2";

// Projects with a screenshot take the full width. The others show their diagram.
const ProjectItem = ({ title, description, tech, image, diagram, live, code }) => (
  <li
    className={
      image
        ? "grid items-center gap-x-12 gap-y-5 md:col-span-2 md:grid-cols-[1.25fr_1fr]"
        : "flex flex-col gap-5"
    }
  >
    {image ? (
      <Image
        src={image}
        alt={`Screenshot of ${title}`}
        width={1280}
        height={720}
        sizes="(min-width: 768px) 640px, 100vw"
        className="w-full rounded border border-line"
      />
    ) : (
      <Diagram steps={diagram} className="sm:h-44" />
    )}
    <div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2">{description}</p>
      <p className="mt-2 font-mono text-sm leading-relaxed text-muted">{tech.join(", ")}</p>
      <p className="mt-2 flex gap-6">
        {live && (
          <a href={live} className={linkClass} aria-label={`Visit ${title}`}>
            Visit
          </a>
        )}
        <a href={code} className={linkClass} aria-label={`${title} on GitHub`}>
          GitHub
        </a>
      </p>
    </div>
  </li>
);

export default ProjectItem;
