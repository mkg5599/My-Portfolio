import Image from "next/image";

const linkClass =
  "inline-block py-1 font-medium text-blue-700 underline-offset-4 hover:underline dark:text-blue-400";

const ProjectItem = ({ title, description, tech, image, live, code }) => (
  <li className="grid gap-4 sm:grid-cols-[1fr_12rem] sm:gap-8">
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-neutral-700 dark:text-neutral-300">{description}</p>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        {tech.join(" · ")}
      </p>
      <p className="mt-1 flex gap-5 text-sm">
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
    {image && (
      <Image
        src={image}
        alt={`Screenshot of ${title}`}
        width={640}
        height={360}
        sizes="(min-width: 640px) 192px, 100vw"
        className="order-first aspect-video w-full rounded-md border border-neutral-200 object-cover object-left-top dark:border-neutral-800 sm:order-none"
      />
    )}
  </li>
);

export default ProjectItem;
