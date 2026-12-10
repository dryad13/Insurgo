function nodesFromText(text) {
  const arrowLine = String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l.includes('→') || l.includes('->'));
  if (!arrowLine) return [];
  return arrowLine
    .split(/\s*(?:→|->)\s*/)
    .map((s) => s.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean)
    .slice(0, 8);
}

export default function SystemDiagram({ text }) {
  const nodes = nodesFromText(text);
  if (nodes.length < 2) return null;

  const width = Math.max(320, nodes.length * 110);
  return (
    <div className="system-diagram" aria-label="System flow from the assistant reply">
      <svg viewBox={`0 0 ${width} 88`} role="img">
        <title>{nodes.join(' → ')}</title>
        {nodes.map((node, i) => {
          const x = 40 + i * 110;
          return (
            <g key={`${node}-${i}`}>
              {i < nodes.length - 1 && (
                <line
                  x1={x + 28}
                  y1={36}
                  x2={x + 82}
                  y2={36}
                  stroke="rgba(251,12,12,0.6)"
                  strokeWidth="1.5"
                />
              )}
              <circle cx={x} cy={36} r="16" fill="rgba(251,12,12,0.12)" stroke="#fb0c0c" />
              <text
                x={x}
                y={70}
                textAnchor="middle"
                fill="#d0d6e0"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.length > 16 ? `${node.slice(0, 14)}…` : node}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
