// Arrowhead shared by every diagram on the page.
const Arrowheads = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      {[
        { id: "arrow", fill: "var(--accent)" },
        { id: "arrow-hero", fill: "#ffffff" },
      ].map(({ id, fill }) => (
        <marker
          key={id}
          id={id}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" fill={fill} />
        </marker>
      ))}
    </defs>
  </svg>
);

export default Arrowheads;
