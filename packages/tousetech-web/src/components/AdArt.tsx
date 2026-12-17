import { useId, type ReactNode } from 'react';

// Drawn stand-ins for photos. Each one fills a square and crops to fit.
type Art = {
  defs?: (id: string) => ReactNode;
  body: (id: string) => ReactNode;
};

function Fade({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

const bubbles = [
  [292, 118, 78],
  [138, 92, 46],
  [196, 196, 30],
  [62, 178, 22],
  [352, 226, 18],
  [226, 34, 14],
  [92, 238, 10],
];

const art = {
  contour: {
    defs: (id) => (
      <>
        <Fade id={`${id}a`} from="#f8ebe2" to="#e6bfa9" />
        <Fade id={`${id}b`} from="#f6dccb" to="#c98a70" />
      </>
    ),
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        <path
          transform="translate(24 44)"
          d="M400 130C330 150 318 196 296 226C272 258 214 262 206 306C200 340 226 360 214 400H400Z"
          fill={`url(#${id}b)`}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d="M400 130C330 150 318 196 296 226C272 258 214 262 206 306C200 340 226 360 214 400"
            transform={`translate(${4 - i * 20} ${40 - i * 2})`}
            fill="none"
            stroke="#9c5a45"
            strokeWidth="1.5"
            opacity={0.6 - i * 0.11}
          />
        ))}
      </>
    ),
  },
  lips: {
    defs: (id) => (
      <>
        <Fade id={`${id}a`} from="#fbdcd7" to="#f2aaa6" />
        <Fade id={`${id}b`} from="#d94a5d" to="#a11d35" />
      </>
    ),
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        <path
          d="M46 272C104 240 152 196 180 200C191 202 195 210 200 210C205 210 209 202 220 200C248 196 296 240 354 272C296 264 250 262 200 270C150 262 104 264 46 272Z"
          fill="#b52a42"
        />
        <path
          d="M46 272C104 268 150 270 200 278C250 270 296 268 354 272C310 332 254 356 200 356C146 356 90 332 46 272Z"
          fill={`url(#${id}b)`}
        />
        <path
          d="M140 312C172 326 222 327 256 313"
          fill="none"
          stroke="#fff"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.35"
        />
      </>
    ),
  },
  beach: {
    defs: (id) => <Fade id={`${id}a`} from="#ffd08a" to="#ff8562" />,
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        <circle cx="278" cy="226" r="76" fill="#fff3d0" />
        <path
          d="M0 254C60 236 110 236 170 252S300 270 400 244V400H0Z"
          fill="#2f9aa0"
        />
        <path
          d="M0 296C70 276 130 284 200 298S330 308 400 288V400H0Z"
          fill="#1b7580"
        />
        <path
          d="M0 350C80 326 150 336 220 346S340 350 400 334V400H0Z"
          fill="#f6dcae"
        />
      </>
    ),
  },
  water: {
    defs: (id) => (
      <>
        <Fade id={`${id}a`} from="#e2f5f4" to="#83c8d2" />
        <radialGradient id={`${id}b`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#bfe6ea" stopOpacity="0.6" />
          <stop offset="1" stopColor="#3d9fb0" stopOpacity="0.75" />
        </radialGradient>
      </>
    ),
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        {bubbles.map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} fill={`url(#${id}b)`} />
            <ellipse
              cx={x - r * 0.36}
              cy={y - r * 0.44}
              rx={r * 0.24}
              ry={r * 0.13}
              fill="#fff"
              transform={`rotate(-35 ${x - r * 0.36} ${y - r * 0.44})`}
            />
          </g>
        ))}
      </>
    ),
  },
  portrait: {
    defs: (id) => <Fade id={`${id}a`} from="#eef1e6" to="#cdd8bf" />,
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        <path d="M130 400V262a112 112 0 0 1 224 0V400Z" fill="#9db08a" />
        <circle cx="242" cy="170" r="24" fill="#4b3226" />
        <path
          d="M190 236a52 52 0 0 1 104 0v34a52 52 0 0 1-104 0Z"
          fill="#4b3226"
        />
        <path d="M224 272h36v50h-36Z" fill="#c98f70" />
        <ellipse cx="242" cy="248" rx="37" ry="44" fill="#dda787" />
        <path
          d="M204 238C212 206 272 206 280 238C262 222 226 224 204 238Z"
          fill="#4b3226"
        />
        <path
          d="M150 400C150 340 182 322 220 314L242 342L264 314C302 322 334 340 334 400Z"
          fill="#3f6b62"
        />
      </>
    ),
  },
  airflow: {
    defs: (id) => (
      <>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0" stopColor="#f2793a" />
          <stop offset="0.4" stopColor="#3a78b8" />
          <stop offset="1" stopColor="#0c2f66" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a2350" stopOpacity="0" />
          <stop offset="0.5" stopColor="#0a2350" stopOpacity="0.8" />
          <stop offset="1" stopColor="#0a2350" stopOpacity="0.9" />
        </linearGradient>
      </>
    ),
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d="M-20 60C70 10 130 110 220 70S350 20 430 70"
            transform={`translate(0 ${i * 27})`}
            fill="none"
            stroke="#fff"
            strokeWidth={11 - i * 1.6}
            strokeLinecap="round"
            opacity={0.85 - i * 0.12}
          />
        ))}
        <rect y="150" width="400" height="250" fill={`url(#${id}b)`} />
      </>
    ),
  },
  roof: {
    defs: (id) => (
      <>
        <Fade id={`${id}a`} from="#1b2738" to="#56697f" />
        <pattern
          id={`${id}b`}
          width="40"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="44" fill="#b5573a" />
          <path
            d="M0 0a20 22 0 0 0 40 0M-20 22a20 22 0 0 0 40 0a20 22 0 0 0 40 0"
            fill="none"
            stroke="#84361f"
            strokeWidth="3"
          />
        </pattern>
      </>
    ),
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        {Array.from({ length: 26 }, (_, i) => (
          <path
            key={i}
            d="m0 0-10 28"
            transform={`translate(${(i * 157) % 410} ${120 + ((i * 89) % 230)})`}
            stroke="#c9d8e8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
          />
        ))}
        <path d="M262 156h36v60h-36Z" fill="#d9cdbf" />
        <path d="M256 148h48v12h-48Z" fill="#b8a897" />
        <path d="M110 190H290L380 330H20Z" fill={`url(#${id}b)`} />
        <path
          d="M108 186H292"
          stroke="#84361f"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path d="M12 326H388V342H12Z" fill="#f4ece1" />
        <path d="M40 342H360V400H40Z" fill="#d9cdbf" />
        <path d="M40 342H360V352H40Z" fill="#b8a897" />
        <path d="M84 366h54v34H84ZM262 366h54v34h-54Z" fill="#ffd98a" />
      </>
    ),
  },
  smile: {
    defs: (id) => <Fade id={`${id}a`} from="#cfe4fc" to="#6faef2" />,
    body: (id) => (
      <>
        <rect width="400" height="400" fill={`url(#${id}a)`} />
        <g transform="translate(60 56) scale(0.7)">
          <path
            d="M90 156C150 184 250 184 310 156C300 226 256 254 200 254S100 226 90 156Z"
            fill="#fff"
            stroke="#fff"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <path
            d="M70 150Q80 148 88 138M330 150Q320 148 312 138"
            fill="none"
            stroke="#fff"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </>
    ),
  },
} satisfies Record<string, Art>;

export type ArtName = keyof typeof art;

export default function AdArt({ name }: { name: ArtName }) {
  const id = useId();
  const { defs, body } = art[name];
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>{defs(id)}</defs>
      {body(id)}
    </svg>
  );
}
