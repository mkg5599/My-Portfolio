const LANE = 44;
const MAIN = 134; // y of the main line
const LEFT = 30;
const RIGHT = 1130;
const BEND = 34; // width of the curve where a branch leaves or joins the main line

const months = ([year, month]) => year * 12 + month - 1;

const y = (lane) => MAIN + lane * LANE;

const Branch = ({ job, x, now, href }) => {
  const { start, end, lane, note, name = job.company } = job.branch;
  const from = x(months(start));
  const to = end ? x(months(end) + 1) : now;
  const laneY = y(lane);
  const above = lane <= 0;
  const labelY = above ? laneY - (note ? 32 : 13) : laneY + 25;

  let line = `M${from} ${laneY}H${to}`;
  if (lane !== 0) {
    const leave = `M${from - BEND} ${MAIN}C${from - BEND / 2} ${MAIN} ${from - BEND / 2} ${laneY} ${from} ${laneY}`;
    const join = `H${to - BEND}C${to - BEND / 2} ${laneY} ${to - BEND / 2} ${MAIN} ${to} ${MAIN}`;
    line = leave + (end ? join : `H${to}`);
  }

  return (
    <a href={href} className="group/branch" style={{ color: `var(--${job.color})` }}>
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        className="[stroke-width:4] group-hover/branch:[stroke-width:6]"
      />
      <circle cx={from} cy={laneY} r="7" fill="currentColor" />
      {!end && (
        <circle cx={to} cy={laneY} r="8" className="fill-panel" stroke="currentColor" strokeWidth="4" />
      )}
      <text
        x={from - 4}
        y={labelY}
        fill="currentColor"
        className="text-[17px] font-semibold group-hover/branch:underline"
      >
        {name}
      </text>
      {note && (
        <text x={from - 4} y={labelY + 18} className="fill-muted text-[14px]">
          {note}
        </text>
      )}
    </a>
  );
};

// Jobs drawn as branches off one line, like a Git history. Wide screens only:
// the job list below carries the same information in the same colors.
const CareerGraph = ({ jobs }) => {
  const today = new Date();
  const first = Math.min(...jobs.map((job) => months(job.branch.start))) - 1;
  const last = months([today.getFullYear(), today.getMonth() + 1]) + 1;
  const x = (month) => LEFT + ((month - first) / (last - first)) * (RIGHT - LEFT);
  const years = [];
  for (let year = Math.ceil(first / 12); year * 12 < last; year += 1) years.push(year);

  return (
    <nav aria-label="Jobs over time" className="mb-14 hidden rounded bg-panel p-6 lg:block">
      <svg viewBox="0 0 1160 310" className="w-full">
        {years.map((year) => (
          <g key={year}>
            <path d={`M${x(year * 12)} 10V282`} className="stroke-line" strokeDasharray="2 6" />
            <text x={x(year * 12)} y="304" textAnchor="middle" className="fill-muted font-mono text-[13px]">
              {year}
            </text>
          </g>
        ))}
        <path d={`M${LEFT} ${MAIN}H${RIGHT}`} className="stroke-line" strokeWidth="4" strokeLinecap="round" />
        {jobs.map((job, i) => (
          <Branch key={job.dates} job={job} x={x} now={RIGHT} href={`#job-${i + 1}`} />
        ))}
      </svg>
    </nav>
  );
};

export default CareerGraph;
