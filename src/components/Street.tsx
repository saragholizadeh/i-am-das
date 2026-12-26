import type { CSSProperties, ReactNode } from 'react';
import { AirplaneHouse, BallerinaHouse, LionHouse, Shop, type ShopProps } from './Houses.tsx';
import { Figure } from './Drawings.tsx';
import { Sign } from './Sign.tsx';
import './street.css';

// The street on the home page. The lion, the ballerina and the airplane live here.
// Everything has the colour of its article: der Bus is blue, die Laterne is red, das Auto is green.
//
// All numbers are "street units". The street goes from x = -800 to 800, and 0 is the middle.
// A phone shows only the three homes in the middle, a big screen shows the shops too.

const SHOPS: ShopProps[] = [
  { article: 'die', noun: 'Bank', x: -822, width: 118, top: 160 },
  { article: 'das', noun: 'Kino', x: -660, width: 126, top: 168 },
  { article: 'der', noun: 'Supermarkt', x: -534, width: 150, top: 174, pointed: true },
  { article: 'die', noun: 'Bäckerei', x: -340, width: 122, top: 172, pointed: true },
  { article: 'der', noun: 'Kiosk', x: 218, width: 112, top: 176 },
  { article: 'die', noun: 'Apotheke', x: 374, width: 128, top: 170, pointed: true },
  { article: 'das', noun: 'Hotel', x: 502, width: 138, top: 124 },
  { article: 'der', noun: 'Bahnhof', x: 686, width: 136, top: 178, pointed: true },
];

const TREES = [-682, -362, 352, 663];
const LAMPS = [-535, -211, -66, 66, 211, 501];

const STARS = [
  [-760, 60], [-690, 26], [-610, 92], [-540, 40], [-470, 70], [-400, 22], [-330, 84], [-262, 38], [-190, 88], [-150, 14],
  [-70, 96], [-20, 10], [62, 98], [118, 12], [196, 88], [240, 36], [300, 66], [380, 18], [450, 80], [520, 34], [600, 62],
  [680, 24], [750, 74],
];

const LABEL =
  'A street in an old German town. The lion lives in the blue house with the sign der. ' +
  'The ballerina dances on the roof of the red house with the sign die. The green house with the sign das is the home of the airplane.';

export function Street() {
  return (
    <header className="street">
      <div role="img" aria-label={LABEL}>
        <Cloud x={24} y={4} width={50} />
        <Cloud x={150} y={104} width={64} />
        <Cloud x={-520} y={50} width={130} />
        <Cloud x={430} y={34} width={120} />
        <Town />
        <Place className="ballerina-place" x={-42} y={89} width={86}>
          <Figure article="die" />
        </Place>
        <Place className="house-sign" x={-132} y={234}>
          <Sign article="der" />
        </Place>
        <Place className="house-sign" x={0} y={234}>
          <Sign article="die" />
        </Place>
        <Place className="house-sign" x={132} y={234}>
          <Sign article="das" />
        </Place>
        <Place className="lion-place" x={-172} y={146} width={80}>
          <Figure article="der" />
        </Place>
        <Place className="paws" x={-160} y={207} width={56}>
          <Paws />
        </Place>
        <Place className="drive tram" x={228} y={274} width={214}>
          <Tram />
        </Place>
        <Place className="drive bus" x={-190} y={312} width={146}>
          <Bus />
        </Place>
        <Place className="drive car" x={78} y={330} width={112}>
          <Car />
        </Place>
      </div>
      {/* The airplane pulls the name of the app: "I am das". */}
      <div className="flight">
        <h1 className="banner">
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6C30 -4 62 12 100 6S170 0 200 6V54C170 48 138 62 100 54S30 46 0 56L15 30z" fill="#fff" />
            <path d="M7 5q13 24 0 47l10 -2q13 -22 0 -47z M172 3q12 24 0 48l12 2q12 -26 0 -50z" fill="#e1e8ed" />
          </svg>
          I am <Sign article="das" />
        </h1>
        <svg className="rope" viewBox="0 0 30 40" aria-hidden="true">
          <path d="M0 4L30 22L0 36" />
        </svg>
        <Figure article="das" />
      </div>
    </header>
  );
}

// Puts something on the street. The size and the place are in street units.
function Place(props: { className: string; x: number; y: number; width?: number; children: ReactNode }) {
  const { className, x, y, width = 0, children } = props;
  return (
    <div className={`place ${className}`} style={{ '--x': x, '--y': y, '--width': width } as CSSProperties}>
      {children}
    </div>
  );
}

function Cloud({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <Place className="cloud" x={x} y={y} width={width}>
      <svg viewBox="0 0 100 40">
        <path d="M14 38a13 13 0 0 1 2 -26a20 20 0 0 1 36 -4a15 15 0 0 1 24 8a11 11 0 0 1 10 22z" />
      </svg>
    </Place>
  );
}

// Everything that does not move: the sky, the houses, the trees, the lamps and the road.
function Town() {
  return (
    <svg className="street-drawing" viewBox="-800 0 1600 400">
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="light-right">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="light-left" x1="1" x2="0">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="only-night">
        {STARS.map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 3 ? 1.3 : 2.1} fill="#dcecff" />
        ))}
      </g>
      {/* Die Sonne is red, der Mond is blue. It is the spotlight for the ballerina. */}
      <circle className="sun-halo" cx="0" cy="138" r="66" />
      <circle className="sun" cx="0" cy="138" r="50" />
      <g className="only-night moon-spots">
        <circle cx="-26" cy="120" r="8" />
        <circle cx="30" cy="156" r="6" />
        <circle cx="24" cy="108" r="4" />
      </g>

      <path className="hills-far" d="M-800 214Q-640 130 -470 186T-190 168T80 190T330 150T620 178T800 150V310H-800z" />
      {/* A church on the left, a castle on the right. */}
      <path className="hills-far" d="M-404 230V120l12 -44l12 44v40h44v70z M556 200v-84h10v-8h8v8h8v-8h8v8h10v30h40v-46l14 -28l14 28v110z" />
      <path className="hills-near" d="M-800 246Q-560 190 -330 232T150 222T480 226T800 206V310H-800z" />

      {SHOPS.map((shop) => (
        <Shop key={shop.noun} {...shop} />
      ))}
      {TREES.map((x) => (
        <Tree key={x} x={x} />
      ))}
      <LionHouse />
      <BallerinaHouse />
      <AirplaneHouse />

      <path className="pavement" d="M-800 300H800V318H-800z" />
      <path className="kerb" d="M-800 314H800V320H-800z" />
      <path className="asphalt" d="M-800 320H800V390H-800z" />
      <path className="rails" d="M-800 334H800 M-800 344H800" />
      <path className="lane" d="M-800 356H800" />
      <path className="kerb" d="M-800 387H800V394H-800z" />
      <path className="this-side" d="M-800 393H800V400H-800z" />
      {LAMPS.map((x) => (
        <Lamp key={x} x={x} />
      ))}
    </svg>
  );
}

// Der Baum, so it is blue.
function Tree({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path className="trunk" d="M-3.5 306L-2 250H2L3.5 306z M0 272L-12 256 M0 266L11 252" />
      <g className="leaves">
        <circle cx="-13" cy="244" r="17" />
        <circle cx="13" cy="244" r="17" />
        <circle cx="0" cy="222" r="20" />
      </g>
      <g className="leaves-light">
        <circle cx="-6" cy="216" r="8" />
        <circle cx="-17" cy="239" r="6" />
        <circle cx="10" cy="238" r="5" />
      </g>
    </g>
  );
}

// Die Laterne, so it is red.
function Lamp({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle className="only-night" cx="0" cy="224" r="46" fill="url(#glow)" />
      <path className="lamp-post" d="M0 312V236 M-7 312H7 M-8 240H8" />
      <path className="lamp-light" d="M-7 236L-9 217H9L7 236z" />
      <path className="lamp-hat" d="M-11 217L0 206L11 217z" />
    </g>
  );
}

// The lion holds the sign with his paws.
function Paws() {
  return (
    <svg viewBox="0 0 56 14">
      {[0, 40].map((x) => (
        <g key={x}>
          <rect x={x} width="16" height="13" rx="6.5" fill="#f8cb6b" />
          <path className="toes" d={`M${x + 5.5} 7v5 M${x + 10.5} 7v5`} />
        </g>
      ))}
    </svg>
  );
}

function Bus() {
  return (
    <svg viewBox="0 0 146 66">
      <path className="only-night" d="M139 43L222 30V66L139 48z" fill="url(#light-right)" />
      <rect x="1" y="5" width="142" height="50" rx="9" fill="var(--der)" />
      <path className="car-shade" d="M1 40H143V46a9 9 0 0 1 -9 9H10a9 9 0 0 1 -9 -9z" />
      <path className="car-glass" d="M8 12h21v19H8z M32 12h21v19H32z M56 12h21v19H56z M80 12h18v19H80z M103 12h14v38H103z M122 12h8q7 0 8 8l2 13h-18z" />
      <path className="car-line" d="M110 12v38" />
      <text className="street-text" x="72" y="49" fontSize="16" lang="de">
        der Bus
      </text>
      <circle cx="139" cy="45" r="3" fill="#ffe08a" />
      <Wheel x={30} y={55} />
      <Wheel x={118} y={55} />
    </svg>
  );
}

function Car() {
  return (
    <svg viewBox="0 0 112 48">
      <path className="only-night" d="M104 26L180 14V48L104 31z" fill="url(#light-right)" />
      <path d="M3 36Q2 21 18 19L26 17Q36 2 56 2Q75 2 84 17Q108 19 109 32V38H3z" fill="var(--das)" />
      <path className="car-glass" d="M33 17Q41 7 53 7V17z M57 7Q70 7 77 17H57z" />
      <path className="car-shade" d="M3 34H109V38H3z" />
      <text className="street-text" x="56" y="31" fontSize="13.5" lang="de">
        das Auto
      </text>
      <circle cx="104" cy="28" r="3" fill="#ffe08a" />
      <Wheel x={20} y={38} />
      <Wheel x={91} y={38} />
    </svg>
  );
}

function Tram() {
  return (
    <svg viewBox="0 0 214 76">
      <path className="only-night" d="M12 53L-74 42V78L12 58z" fill="url(#light-left)" />
      <path className="car-line" d="M130 14L142 5L130 0 M120 1H140" />
      <path d="M22 14H200Q210 14 210 24V66H6Q3 66 4 58L10 26Q13 14 22 14z" fill="var(--die)" />
      <path className="car-shade" d="M5 52H210V66H6Q3 66 4 58z" />
      <path className="car-glass" d="M16 22h16v20H11.5z M38 22h16v20H38z M58 22h16v20H58z M78 22h16v20H78z M118 22h16v20H118z M138 22h16v20H138z M158 22h16v20H158z M178 22h24v20H178z" />
      <path d="M100 14h12v52h-12z" fill="#2b3640" />
      <text className="street-text" x="106" y="62" fontSize="14" lang="de">
        die Straßenbahn
      </text>
      <circle cx="11" cy="56" r="3" fill="#ffe08a" />
      <path d="M24 66h34v5H24z M156 66h34v5H156z" fill="#1b2228" />
    </svg>
  );
}

function Wheel({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="9.5" fill="#1b2228" />
      <circle cx={x} cy={y} r="4" fill="#c3ccd3" />
    </>
  );
}
