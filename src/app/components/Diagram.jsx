const BOX = 32;
const CHAR = 7.4; // width of one monospace character at 12px

const boxWidth = (step) => Math.max(...step.map((name) => name.length)) * CHAR + 22;

// Steps run left to right, with the boxes of one step stacked.
function acrossLayout(steps) {
  const gap = 40;
  const height = Math.max(...steps.map((step) => step.length)) * 44 - 12;
  let x = 1;
  const boxes = steps.map((step) => {
    const width = boxWidth(step);
    const column = step.map((name, i) => ({
      name,
      width,
      x,
      y: height / 2 + (i - (step.length - 1) / 2) * 44 - BOX / 2,
    }));
    x += width + gap;
    return column;
  });
  const path = (a, b) => {
    const start = a.x + a.width;
    const y = b.y + BOX / 2;
    return {
      line: `M${start} ${a.y + BOX / 2}H${(start + b.x) / 2}V${y}H${b.x - 6}`,
      head: `M${b.x - 9} ${y - 4.5}L${b.x - 1} ${y}L${b.x - 9} ${y + 4.5}z`,
    };
  };
  return { boxes, path, width: x - gap + 1, height };
}

// Steps run top to bottom, with the boxes of one step side by side. Used on phones.
function downLayout(steps) {
  const gap = 30;
  const columnWidths = steps.map((step) => Math.max(boxWidth(step), step.length > 1 ? 0 : 150));
  const totals = steps.map((step, i) => step.length * columnWidths[i] + (step.length - 1) * 10);
  const width = Math.max(270, ...totals);
  const boxes = steps.map((step, row) => {
    const columnWidth = columnWidths[row];
    return step.map((name, i) => ({
      name,
      width: columnWidth,
      x: (width - totals[row]) / 2 + i * (columnWidth + 10),
      y: row * (BOX + gap),
    }));
  });
  const path = (a, b) => {
    const start = a.y + BOX;
    const x = b.x + b.width / 2;
    return {
      line: `M${a.x + a.width / 2} ${start}V${(start + b.y) / 2}H${x}V${b.y - 6}`,
      head: `M${x - 4.5} ${b.y - 9}L${x} ${b.y - 1}L${x + 4.5} ${b.y - 9}z`,
    };
  };
  return { boxes, path, width, height: steps.length * (BOX + gap) - gap };
}

const Drawing = ({ layout, className }) => {
  const { boxes, path, width, height } = layout;
  return (
    <svg
      viewBox={`-1 -1 ${width + 2} ${height + 2}`}
      className={className}
      style={{ maxWidth: width * 1.1 }}
      aria-hidden="true"
    >
      {boxes.slice(0, -1).flatMap((step, i) =>
        step.flatMap((from) =>
          boxes[i + 1].map((to) => {
            const { line, head } = path(from, to);
            return (
              <g key={`${from.name} ${to.name}`}>
                <path d={line} fill="none" stroke="currentColor" strokeWidth="1.3" />
                <path d={head} fill="currentColor" />
              </g>
            );
          })
        )
      )}
      {boxes.flat().map((box) => (
        <g key={box.name}>
          <rect
            x={box.x}
            y={box.y}
            width={box.width}
            height={BOX}
            rx="2"
            className="fill-node"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <text
            x={box.x + box.width / 2}
            y={box.y + BOX / 2 + 4}
            textAnchor="middle"
            className="fill-ink font-mono text-[12px]"
          >
            {box.name}
          </text>
        </g>
      ))}
    </svg>
  );
};

// Lines take the text color, so a parent can recolor the drawing.
const Diagram = ({ steps, className = "" }) => (
  <div
    role="img"
    aria-label={`Diagram: ${steps.map((step) => step.join(", ")).join(" to ")}`}
    className={`flex items-center justify-center rounded bg-panel p-5 text-accent ${className}`}
  >
    <Drawing layout={acrossLayout(steps)} className="hidden w-full sm:block" />
    <Drawing layout={downLayout(steps)} className="w-full sm:hidden" />
  </div>
);

export default Diagram;
