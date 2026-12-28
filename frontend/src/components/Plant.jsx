const stemTops = [158, 130, 102, 74, 54]

function getStage(percent) {
  if (percent <= 0) return 0
  if (percent < 25) return 1
  if (percent < 50) return 2
  if (percent < 75) return 3
  return 4
}

function Seed() {
  return <ellipse cx="120" cy="155" rx="9" ry="6" fill="#d9b06c" />
}

function Leaf({ y, size, side }) {
  return (
    <g transform={`translate(120 ${y}) scale(${side * size} ${size})`}>
      <path d="M0 0C10-26 38-30 58-20C46 2 22 10 0 0z" fill={side > 0 ? '#3d9a56' : '#54b468'} />
      <path d="M0 0C18-8 36-14 58-20" stroke="#24693b" strokeWidth="2" fill="none" />
    </g>
  )
}

function Sprout({ stage }) {
  const top = stemTops[stage]
  const middle = (160 + top) / 2
  const leafPairs = Array.from({ length: stage }, (_, i) => ({ y: top + 6 + i * 26, size: 0.62 + i * 0.13 }))

  return (
    <>
      <path d={`M120 160C116 ${middle} 123 ${middle} 120 ${top}`} stroke="#2c7a45" strokeWidth="6" strokeLinecap="round" fill="none" />
      {leafPairs.map(({ y, size }) => (
        <g key={y}>
          <Leaf y={y + 4} size={size} side={-1} />
          <Leaf y={y} size={size} side={1} />
        </g>
      ))}
      <path d={`M120 ${top + 2}c-9-6-9-18 0-26c9 8 9 20 0 26z`} fill="#7ccf7f" />
    </>
  )
}

function Pot({ color }) {
  return (
    <>
      <path d="M82 164h76l-9 34H91z" fill={color} />
      <path d="M134 164h24l-9 34h-20z" fill="#0002" />
      <rect x="76" y="156" width="88" height="14" rx="5" fill={color} />
      <rect x="76" y="156" width="88" height="5" rx="2.5" fill="#fff5" />
    </>
  )
}

function Tree() {
  return (
    <>
      <path d="M30 206C62 184 178 184 210 206z" fill="#7fb56b" />
      <path d="M113 150L88 120M128 144L154 118" stroke="#8a5a34" strokeWidth="7" strokeLinecap="round" />
      <path d="M100 196C111 180 112 150 107 116h28C130 150 131 180 142 196C134 192 128 193 121 198C114 193 108 192 100 196z" fill="#8a5a34" />
      <path d="M124 116h11C130 150 131 180 142 196C134 192 130 192 126 194C122 172 125 146 124 116z" fill="#6f4526" />
      <path d="M58 110A19 19 0 0 1 44 80A21 21 0 0 1 62 48A24 24 0 0 1 96 24A26 26 0 0 1 140 22A24 24 0 0 1 176 44A23 23 0 0 1 196 78A21 21 0 0 1 184 112A21 21 0 0 1 152 128A19 19 0 0 1 120 132A19 19 0 0 1 88 128A20 20 0 0 1 58 110z" fill="#2f8248" />
      <path d="M64 94A15 15 0 0 1 54 70A18 18 0 0 1 72 44A20 20 0 0 1 102 26A20 20 0 0 1 136 26A20 20 0 0 1 164 46A17 17 0 0 1 174 74A16 16 0 0 1 156 94A19 19 0 0 1 124 102A19 19 0 0 1 92 102A17 17 0 0 1 64 94z" fill="#3d9a56" />
      <path d="M74 66A12 12 0 0 1 78 46A17 17 0 0 1 102 32A16 16 0 0 1 128 34A13 13 0 0 1 140 52A12 12 0 0 1 126 66A16 16 0 0 1 100 72A16 16 0 0 1 74 66z" fill="#54b468" />
      <path d="M146 60q5 6 10 0q5 6 10 0M128 84q5 6 10 0q5 6 10 0M74 86q5 6 10 0q5 6 10 0M104 115q5 6 10 0q5 6 10 0M160 100q5 6 10 0q5 6 10 0M64 108q5 6 10 0q5 6 10 0" stroke="#24693b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M84 58q5 6 10 0q5 6 10 0M108 46q5 6 10 0q5 6 10 0" stroke="#8fd694" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M66 198l-4-9M68 198l1-11M70 198l5-8M168 199l-5-8M170 199l1-11M172 199l5-8" stroke="#4f8f45" strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
}

export function Plant({ percent, color }) {
  const stage = getStage(percent)

  return (
    <svg className="h-52 w-full" viewBox="0 0 240 210" role="img" aria-label={`Plant at ${percent}% growth`}>
      {percent >= 100 ? (
        <Tree />
      ) : (
        <>
          <ellipse cx="120" cy="198" rx="62" ry="6" fill="#0003" />
          {stage === 0 ? <Seed /> : <Sprout stage={stage} />}
          <Pot color={color} />
        </>
      )}
    </svg>
  )
}
