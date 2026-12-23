const Box = ({ x, y, width, title, detail, solid }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={detail ? 66 : 48}
      rx="3"
      strokeWidth="1.6"
      className={solid ? "fill-white stroke-white" : "fill-hero stroke-white"}
    />
    <text
      x={x + 14}
      y={y + 29}
      className={`font-mono ${detail ? "text-[17px]" : "text-[14px]"} ${solid ? "fill-[#1a43bf]" : "fill-white"}`}
    >
      {title}
    </text>
    {detail && (
      <text
        x={x + 14}
        y={y + 49}
        className={`font-mono text-[13px] ${solid ? "fill-[#1a43bf]" : "fill-white"}`}
      >
        {detail}
      </text>
    )}
  </g>
);

const Arrow = ({ d, dashed }) => (
  <path
    d={d}
    className="fill-none stroke-white"
    strokeWidth="1.6"
    strokeDasharray={dashed ? "5 5" : undefined}
    markerEnd="url(#arrow-hero)"
  />
);

const Label = ({ x, y, children }) => (
  <text x={x} y={y} className="fill-white font-mono text-[13px]">
    {children}
  </text>
);

const HeroDiagram = () => (
  <figure>
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <marker
          id="arrow-hero"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" fill="#ffffff" />
        </marker>
      </defs>
    </svg>
    <div
      role="img"
      aria-label="Diagram: the browser sends voice or text to the agent loop, which calls Gemini and runs tools on an MCP server. The server searches the product catalog, which uses Gemini embeddings."
    >
      <svg viewBox="0 0 582 384" className="hidden w-full sm:block" aria-hidden="true">
        <Arrow d="M100 67V157" />
        <Arrow d="M201 192H353" />
        <Arrow d="M100 226V315" />
        <Arrow d="M201 350H353" />
        <Arrow d="M468 316V227" dashed />
        <circle
          r="6"
          className="packet fill-[#ffd166]"
          style={{ offsetPath: "path('M100 67V350H468')" }}
        />
        <Label x={112} y={117}>voice or text</Label>
        <Label x={222} y={182}>function calls</Label>
        <Label x={112} y={275}>tools/call</Label>
        <Label x={250} y={340}>search</Label>
        <Label x={480} y={275}>embeddings</Label>
        <Box x={1} y={1} width={200} title="Browser" detail="chat and microphone" />
        <Box x={1} y={159} width={200} title="Agent loop" detail="Next.js, TypeScript" solid />
        <Box x={355} y={159} width={225} title="Gemini" detail="model and transcription" />
        <Box x={1} y={317} width={200} title="MCP server" detail="FastAPI, Python" solid />
        <Box x={355} y={317} width={225} title="Product catalog" detail="vector index" />
      </svg>
      <svg viewBox="0 0 342 250" className="w-full sm:hidden" aria-hidden="true">
        <Arrow d="M65 49V99" />
        <Arrow d="M131 125H189" />
        <Arrow d="M65 149V199" />
        <Arrow d="M131 225H189" />
        <Arrow d="M266 200V151" dashed />
        <Label x={76} y={79}>voice or text</Label>
        <Label x={76} y={179}>tools/call</Label>
        <Label x={180} y={179}>embeddings</Label>
        <Box x={1} y={1} width={130} title="Browser" />
        <Box x={1} y={101} width={130} title="Agent loop" solid />
        <Box x={191} y={101} width={150} title="Gemini" />
        <Box x={1} y={201} width={130} title="MCP server" solid />
        <Box x={191} y={201} width={150} title="Product catalog" />
      </svg>
    </div>
    <figcaption className="mt-5 text-[15px] text-[#dfe8ff]">
      How my{" "}
      <a href="#projects" className="underline underline-offset-4 hover:text-white">
        Voice Shopping Agent
      </a>{" "}
      works
    </figcaption>
  </figure>
);

export default HeroDiagram;
