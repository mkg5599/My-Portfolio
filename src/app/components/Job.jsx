import Diagram from "./Diagram";

const Job = ({ id, title, company, location, dates, color, results, diagram, points }) => (
  <li
    id={id}
    style={{ "--job": `var(--${color})` }}
    className="group relative grid scroll-mt-8 gap-x-12 gap-y-5 pb-14 pl-9 last:pb-0 lg:grid-cols-[17rem_1fr]"
  >
    <span
      aria-hidden="true"
      className="absolute -bottom-2 left-1.5 top-2 w-1 bg-[var(--job)] group-last:bottom-0"
    />
    <span
      aria-hidden="true"
      className="absolute left-0 top-1.5 h-4 w-4 rounded-full bg-[var(--job)]"
    />
    <div>
      <h3 className="text-xl font-semibold leading-snug">{title}</h3>
      <p className="mt-1">
        {company}, {location}
      </p>
      <p className="mt-1 font-mono text-sm text-muted">{dates}</p>
    </div>
    <div className="min-w-0">
      {results && (
        <dl className="mb-6 grid grid-cols-3 gap-4 sm:gap-8">
          {results.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm leading-snug text-muted sm:text-base">{label}</dt>
              <dd className="wide text-2xl font-semibold text-[var(--job)] sm:text-4xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <ul className="max-w-[75ch] list-disc space-y-2 pl-5 marker:text-[var(--job)]">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {diagram && <Diagram steps={diagram} className="mt-6 !text-[var(--job)]" />}
    </div>
  </li>
);

export default Job;
