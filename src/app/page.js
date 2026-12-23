import CareerGraph from "./components/CareerGraph";
import Header from "./components/Header";
import HeroDiagram from "./components/HeroDiagram";
import Job from "./components/Job";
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

const container = "mx-auto max-w-[77rem] px-5 sm:px-8";
const links = [
  { label: "View resume", href: profile.resume },
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
];
const row = "gap-x-12 py-2.5 lg:grid lg:grid-cols-[17rem_1fr]";

export default function Home() {
  return (
    <div id="top">
      <div className="blueprint bg-hero text-white">
        <div className={container}>
          <Header />
          <div className="grid items-center gap-x-14 gap-y-12 pb-16 pt-6 lg:grid-cols-[1fr_1.05fr] lg:pb-24 lg:pt-14">
            <div>
              <h1 className="wide [text-wrap:balance] text-[2.3rem] font-semibold leading-[1.07] tracking-tight sm:text-5xl xl:text-[3.4rem]">
                {profile.headline}
              </h1>
              <p className="mt-6 max-w-[46ch] text-lg text-[#dfe8ff]">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded bg-white px-5 py-3 sm:px-6 font-semibold text-[#1a43bf] hover:bg-[#dfe8ff]"
                >
                  Email me
                </a>
                {links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    className="py-2 underline underline-offset-4 hover:decoration-2"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <HeroDiagram />
          </div>
        </div>
      </div>

      <main className={`${container} pb-20`}>
        <Section id="experience" title="Experience">
          <CareerGraph jobs={experience} />
          <ol>
            {experience.map((job, i) => (
              <Job key={job.dates} id={`job-${i + 1}`} {...job} />
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectItem key={project.title} featured={i === 0} {...project} />
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="stack">
            {skills.map(({ group, area, items }) => (
              <div
                key={group}
                style={{ "--area": area }}
                className="rounded border border-accent bg-panel p-5"
              >
                <dt className="font-semibold">{group}</dt>
                <dd className="mt-1.5 font-mono text-sm leading-relaxed">{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education and certifications">
          <ul>
            {education.map((item) => (
              <li key={item.school} className={row}>
                <p className="font-mono text-sm leading-6 text-muted">{item.dates}</p>
                <div>
                  <h3 className="font-semibold">{item.school}</h3>
                  <p>
                    {item.degree}, {item.detail}
                  </p>
                </div>
              </li>
            ))}
            {certifications.map((item) => (
              <li key={item.name} className={row}>
                <p className="font-mono text-sm leading-6 text-muted">{item.detail}</p>
                <h3 className="font-semibold">{item.name}</h3>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer id="contact" className="blueprint bg-hero text-white">
        <div className={`${container} py-16 lg:py-24`}>
          <h2 className="wide [text-wrap:balance] text-3xl font-semibold tracking-tight sm:text-5xl">
            Have a question or want to say hi?
          </h2>
          <p className="mt-5 text-lg text-[#dfe8ff]">Email is the best way to reach me.</p>
          <p className="mt-6">
            <a
              href={`mailto:${profile.email}`}
              className="inline-block break-all py-1 text-xl font-semibold underline underline-offset-[6px] hover:decoration-2 sm:text-3xl"
            >
              {profile.email}
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-7">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-block py-2 underline underline-offset-4 hover:decoration-2"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
