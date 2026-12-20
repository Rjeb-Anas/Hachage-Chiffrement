import { memo } from 'react'
// Des courbes concentriques déformées dessinent les crêtes du doigt.
const curves = Array.from({ length: 27 }, (_, i) => {
  const k = (i + 1) / 27
  const points = []
  for (let j = 0; j <= 180; j++) {
    const theta = (j * Math.PI) / 90
    const x = k * 171 * Math.cos(theta)
    const y = k * 209 * Math.sin(theta)
    const a = x + 15 * Math.sin(y / 55 + k * 2) + 9 * Math.cos(y / 31 + x / 34) * k + 16 * k
    const b = y + 21 * Math.sin(x / 41 + 1) * k + 24 * Math.cos(x / 60 - y / 110) * k + 20 * (1 - k)
    points.push(a.toFixed(2) + ' ' + b.toFixed(2))
  }
  return 'M' + points.join('L') + 'Z'
})
const binary = '01101001 11000010 10100110 01010011 11100101 00010110 10101011 11001001 '.repeat(5)
export default memo(function Print() {
  return (
    <svg
      className="print"
      viewBox="0 0 600 490"
      aria-label="Empreinte digitale illustrée de lignes et de chiffres binaires"
      role="img"
    >
      <defs>
        <pattern id="paper" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#294699" opacity=".22" />
        </pattern>
        <linearGradient id="ink" x2=".8" y2="1">
          <stop stopColor="#121d48" />
          <stop offset=".53" stopColor="#2247bc" />
          <stop offset="1" stopColor="#536ff9" />
        </linearGradient>
      </defs>
      <rect x="16" y="28" width="570" height="427" fill="url(#paper)" />
      <g transform="translate(285 234) rotate(24)">
        {curves.map((d, i) => (
          <g key={i}>
            <path
              id={'line' + i}
              d={d}
              stroke="url(#ink)"
              fill="none"
              strokeLinecap="round"
              strokeWidth={i % 6 === 4 ? 1.2 : 4.3}
              strokeDasharray={
                i % 6 === 4 ? '1 5' : i < 4 ? '' : 80 + i * 13 + ' 13 ' + (60 + i * 6) + ' 9'
              }
              strokeDashoffset={i * i * 17}
            />
            {i % 6 === 4 && (
              <text
                fontFamily="JetBrains Mono Variable"
                fontSize="7.7"
                fontWeight="700"
                fill="#203d9b"
                stroke="#fcfbf6"
                strokeWidth="1.4"
                paintOrder="stroke"
              >
                <textPath href={'#line' + i} dy="2">
                  {binary}
                </textPath>
              </text>
            )}
          </g>
        ))}
      </g>
      <g fill="none" stroke="#2441b6" strokeWidth="2">
        <path d="M96 82V46H132M467 46H503V82M96 398V434H132M467 434H503V398" />
      </g>
      <g className="scan">
        <path d="M58 258H540" stroke="#e95824" strokeWidth="1.7" />
        <circle cx="58" cy="258" r="4" fill="#e95824" />
        <rect x="477" y="242" width="86" height="30" rx="4" fill="#e95824" />
        <text
          x="520"
          y="262"
          fontSize="14"
          fontWeight="700"
          fontFamily="JetBrains Mono Variable"
          fill="white"
          textAnchor="middle"
        >
          256 bits
        </text>
      </g>
    </svg>
  )
})
