const stemTops = [158, 130, 102, 74, 54]
const petalAngles = [0, 60, 120, 180, 240, 300]

function getStage(percent) {
  if (percent <= 0) return 0
  if (percent < 25) return 1
  if (percent < 50) return 2
  if (percent < 75) return 3
  return 4
}

function Leaf({ y, size, side }) {
  return (
    <g transform={`translate(120 ${y}) scale(${side * size} ${size})`}>
      <path d="M0 0C10-26 38-30 58-20C46 2 22 10 0 0z" fill={side > 0 ? '#3d9a56' : '#54b468'} />
      <path d="M0 0C18-8 36-14 58-20" stroke="#24693b" strokeWidth="2" fill="none" />
    </g>
  )
}

function Flower({ y, color }) {
  return (
    <g transform={`translate(120 ${y})`}>
      {petalAngles.map((angle) => (
        <ellipse key={angle} cy="-17" rx="11" ry="16" fill={color} transform={`rotate(${angle})`} />
      ))}
      <circle r="10" fill="#ffd95e" />
    </g>
  )
}

export function Plant({ percent, color }) {
  const stage = getStage(percent)
  const top = stemTops[stage]
  const middle = (160 + top) / 2
  const leafPairs = Array.from({ length: stage }, (_, i) => ({ y: top + 6 + i * 26, size: 0.62 + i * 0.13 }))

  return (
    <svg className="h-52 w-full" viewBox="0 0 240 210" role="img" aria-label={`Plant at ${percent}% growth`}>
      <ellipse cx="120" cy="198" rx="62" ry="6" fill="#0003" />
      {stage === 0 && <ellipse cx="120" cy="155" rx="9" ry="6" fill="#d9b06c" />}
      {stage > 0 && (
        <path d={`M120 160C116 ${middle} 123 ${middle} 120 ${top}`} stroke="#2c7a45" strokeWidth="6" strokeLinecap="round" fill="none" />
      )}
      {leafPairs.map(({ y, size }) => (
        <g key={y}>
          <Leaf y={y + 4} size={size} side={-1} />
          <Leaf y={y} size={size} side={1} />
        </g>
      ))}
      {stage > 0 && percent < 100 && <path d={`M120 ${top + 2}c-9-6-9-18 0-26c9 8 9 20 0 26z`} fill="#7ccf7f" />}
      {percent >= 100 && <Flower y={top - 6} color={color} />}
      <path d="M82 164h76l-9 34H91z" fill={color} />
      <path d="M134 164h24l-9 34h-20z" fill="#0002" />
      <rect x="76" y="156" width="88" height="14" rx="5" fill={color} />
      <rect x="76" y="156" width="88" height="5" rx="2.5" fill="#fff5" />
    </svg>
  )
}
