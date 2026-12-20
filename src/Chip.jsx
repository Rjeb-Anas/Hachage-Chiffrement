import { Fingerprint } from 'lucide-react'
const tile =
  'M-173 -12L-13 -104Q0 -111 13 -104L173 -12Q193 0 173 12L13 104Q0 111 -13 104L-173 12Q-193 0 -173 -12Z'
function Plate({ offset, base }) {
  return (
    <g transform={'translate(360 ' + offset + ')'} strokeLinejoin="round">
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          transform={'translate(0 ' + (14 - i) + ')'}
          d={tile}
          fill="#112a56"
          stroke={i % 5 === 0 ? '#579bfa' : 'url(#edge)'}
          strokeWidth="2"
        />
      ))}
      <path
        d={tile}
        fill={base ? 'url(#lower)' : 'url(#upper)'}
        stroke={base ? '#80aaff' : '#92fff7'}
        strokeWidth="2.2"
      />
      <path
        d={tile}
        fill="none"
        transform="scale(.91)"
        stroke={base ? '#a698ff' : '#92fff7'}
        strokeWidth="1.5"
        strokeDasharray={base ? '2 5' : ''}
        opacity=".6"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={'scale(' + side + ' 1)'}>
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d={'M' + (24 + i * 10) + ' ' + (106 - i * 5.74) + 'v5'}
              stroke={base ? '#bfbaff' : '#85fff1'}
              strokeWidth="4"
            />
          ))}
        </g>
      ))}
    </g>
  )
}
export default function Chip() {
  return (
    <svg
      className="shield"
      viewBox="0 0 720 500"
      role="img"
      aria-label="Processeur cryptographique surmonté d’une empreinte digitale"
    >
      <defs>
        {[
          ['edge', '#6278df', '#133b73', '#53f4e2', '#14347d', '#907bff'],
          ['upper', '#2f92ac', '#173c78', '#112952', '#116b80'],
          ['lower', '#7154cd', '#112b55', '#523f98'],
        ].map(([id, ...colors]) => (
          <linearGradient key={id} id={id} x2="1" y2={id === 'edge' ? '0' : '.6'}>
            {colors.map((c, i) => (
              <stop key={i} stopColor={c} offset={i / (colors.length - 1)} />
            ))}
          </linearGradient>
        ))}
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <pattern id="iso" width="84" height="48" patternUnits="userSpaceOnUse">
          <path d="M0 24L42 0L84 24L42 48Z" fill="none" stroke="#6cb4ff" opacity=".22" />
          <circle cx="42" r="1.7" fill="#81cfff" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".3" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="mask">
          <ellipse cx="360" cy="250" rx="360" ry="235" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#mask)">
        <rect width="720" height="500" fill="url(#iso)" />
        {[-1, 1].map((side) => (
          <g key={side} transform={'translate(360 280) scale(' + side + ' 1)'}>
            {Array.from({ length: 12 }, (_, i) => {
              let d = 'M95 ' + (i * 16 - 90) + 'l145 ' + (i < 6 ? -82 : 82) + 'h146'
              return (
                <g key={i} fill="none" stroke={i % 2 ? '#65fff3' : '#ad9aff'}>
                  <path d={d} opacity=".6" />
                  <path
                    className="pulse"
                    d={d}
                    pathLength="1000"
                    strokeDasharray="90 910"
                    strokeWidth="3"
                    style={{ animationDelay: -i * 0.63 + 's' }}
                  />
                </g>
              )
            })}
          </g>
        ))}
      </g>
      <g opacity=".7" filter="url(#glow)">
        <path d={tile} transform="translate(360 302)" fill="#347cf9" />
      </g>
      <Plate offset={292} base />
      <Plate offset={242} base />
      <g className="buoy">
        <Plate offset={191} />
        <g transform="translate(360 187) scale(1 .62) rotate(-30)">
          <Fingerprint
            x="-90"
            y="-90"
            width="180"
            height="180"
            color="#48fff9"
            strokeWidth={2}
            filter="url(#glow)"
          />
          <Fingerprint x="-90" y="-90" width="180" height="180" color="#aefff9" strokeWidth={1.15} />
        </g>
      </g>
      {[
        [140, 125],
        [592, 136],
        [115, 330],
        [584, 341],
        [266, 69],
        [443, 82],
        [253, 410],
        [482, 404],
      ].map(([x, y], i) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'} fill={i % 2 ? '#b9acff' : '#61f7df'}>
          <path d="M0 5v36" stroke="currentColor" opacity=".3" />
          <circle cy="42" r="3" />
          <circle cy="42" r="9" opacity=".14" />
          <text textAnchor="middle" fontFamily="JetBrains Mono Variable" fontSize="15">
            {['0110', '3A', 'B4', '1001', 'F2', '1C', '01', 'E8'][i]}
          </text>
        </g>
      ))}
    </svg>
  )
}
