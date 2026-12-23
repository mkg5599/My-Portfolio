import Header from "./components/Header";
import ProjectItem from "./components/ProjectItem";
import Section from "./components/Section";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "./content";

const muted = "text-neutral-600 dark:text-neutral-400";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main className="mx-auto max-w-3xl px-6">
        <section className="pb-16 pt-12 sm:pt-20">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className={`mt-3 text-xl ${muted}`}>{profile.title}</p>
          <p className="mt-6 max-w-2xl text-lg text-neutral-700 dark:text-neutral-300">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-blue-700 px-5 py-2.5 font-medium text-white hover:bg-blue-800"
            >
              Email me
            </a>
            <a
              href={profile.resume}
              className="rounded-md border border-neutral-300 px-5 py-2.5 font-medium hover:border-neutral-500 dark:border-neutral-700 dark:hover:border-neutral-500"
            >
              View resume
            </a>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={`${job.company} ${job.title}`}>
                <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
                  <h3 className="font-semibold">{job.title}</h3>
                  <p className={`shrink-0 text-sm ${muted}`}>{job.dates}</p>
                </div>
                <p className={muted}>
                  {job.company}, {job.location}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700 marker:text-neutral-400 dark:text-neutral-300">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-10">
            {projects.map((project) => (
              <ProjectItem key={project.title} {...project} />
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-4">
            {skills.map(({ group, items }) => (
              <div key={group} className="sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-medium">{group}</dt>
                <dd className="text-neutral-700 dark:text-neutral-300">{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education and certifications">
          <ul className="space-y-6">
            {education.map((item) => (
              <li key={item.school}>
                <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
                  <h3 className="font-semibold">{item.school}</h3>
                  <p className={`shrink-0 text-sm ${muted}`}>{item.dates}</p>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  {item.degree}, {item.detail}
                </p>
              </li>
            ))}
            {certifications.map((item) => (
              <li
                key={item.name}
                className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline"
              >
                <h3 className="font-semibold">{item.name}</h3>
                <p className={`shrink-0 text-sm ${muted}`}>{item.detail}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-neutral-700 dark:text-neutral-300">
            Have a question or want to say hi? Email is the best way to reach me.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-medium text-blue-700 dark:text-blue-400">
            {[
              { label: profile.email, href: `mailto:${profile.email}` },
              { label: "LinkedIn", href: profile.linkedin },
              { label: "GitHub", href: profile.github },
            ].map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}
