import type { Article } from '../types.ts';

// Houses with dark wooden beams, like in an old German town. All colours are in street.css.
// The numbers are "street units", see Street.tsx. The houses stand on the line y = 300.

const GROUND = 300;

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

// The beams of one floor: a frame, two posts, and a leaning beam on each side.
function Beams({ x, y, width, height, side = width * 0.26 }: Box & { side?: number }) {
  const right = x + width;
  const bottom = y + height;
  return (
    <path
      className="beams"
      d={`M${x} ${y}H${right}V${bottom}H${x}z M${x + side} ${y}V${bottom} M${right - side} ${y}V${bottom}
        M${x} ${bottom}L${x + side} ${y} M${right} ${bottom}L${right - side} ${y}`}
    />
  );
}

function Window({ x, y, width, height, dark = false }: Box & { dark?: boolean }) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} className={dark ? 'glass-dark' : 'glass'} />
      <path className="shine" d={`M${x} ${y + height * 0.7}L${x + width * 0.7} ${y}H${x}z`} />
      <path
        className="frame"
        d={`M${x} ${y}h${width}v${height}h${-width}z M${x + width / 2} ${y}v${height} M${x} ${y + height * 0.38}h${width}`}
      />
    </>
  );
}

// A box with flowers: die Blume is red, das Blatt (the leaf) is green.
function Flowers({ x, y, width }: Omit<Box, 'height'>) {
  const count = Math.round(width / 7);
  return (
    <>
      <path d={`M${x + 2} ${y}h${width - 4}`} stroke="#2f9b6b" strokeWidth="8" strokeLinecap="round" />
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={x + ((i + 0.5) * width) / count}
          cy={y - (i % 2 ? 5 : 1)}
          r="3.2"
          fill={i % 2 ? '#f0747c' : 'var(--die)'}
        />
      ))}
      <path className="wood" d={`M${x - 2} ${y + 4}h${width + 4}v7h${-width - 4}z`} />
    </>
  );
}

function Door({ x, width = 26, height = 40 }: { x: number; width?: number; height?: number }) {
  const top = GROUND - height;
  return (
    <>
      <path className="wood" d={`M${x} ${GROUND}V${top + 8}q${width / 2} -14 ${width} 0V${GROUND}z`} />
      <rect x={x + 5} y={top + 10} width={width - 10} height={height * 0.32} rx="2" className="glass" />
      <circle cx={x + width - 5} cy={GROUND - 15} r="1.8" fill="var(--town)" />
    </>
  );
}

// The home of the lion. The lion looks out of the big window, Street.tsx puts it there.
export function LionHouse() {
  return (
    <g className="home-der">
      <path className="wood" d="M-182 130V94h18v36z" />
      <path className="tiles" d="M-207 152L-193 106H-71L-57 152z" />
      <path className="tile-lines" d="M-203 141H-61 M-200 130H-64 M-196 118H-68" />
      <rect className="wall" x="-201" y="152" width="138" height="98" />
      <rect className="wall" x="-196" y="250" width="128" height="50" />
      <path className="shade" d="M-201 152H-63V159H-201z M-196 250H-68V255H-196z" />
      <Beams x={-198.5} y={154.5} width={133} height={93} side={26} />
      <rect className="room" x="-168" y="160" width="72" height="54" />
      <Window x={-187} y={264} width={24} height={24} />
      <Window x={-101} y={264} width={24} height={24} dark />
      <Door x={-145} />
    </g>
  );
}

// The home of the ballerina. The flat roof is the stage.
export function BallerinaHouse() {
  return (
    <g className="home-die">
      <path className="tiles" d="M-70 214V206L-46 172H46L70 206V214z" />
      <path className="tile-lines" d="M-68 203H68 M-60 192H60 M-52 181H52" />
      {[-27, 27].map((x) => (
        <g key={x}>
          <circle cx={x} cy="194" r="10" className="wood" />
          <circle cx={x} cy="194" r="7" className="glass" />
        </g>
      ))}
      <path className="wood" d="M-54 165H54V174H-54z" />
      {[-44, -22, 0, 22, 44].map((x) => (
        <circle key={x} cx={x} cy="169.5" r="2.6" fill="#ffe08a" />
      ))}
      <rect className="wall" x="-64" y="214" width="128" height="86" />
      <path className="shade" d="M-64 214H64V221H-64z" />
      <Beams x={-61.5} y={216.5} width={123} height={36} side={24} />
      <Window x={-54} y={264} width={26} height={22} />
      <Window x={28} y={264} width={26} height={22} />
      <Flowers x={-56} y={287} width={30} />
      <Flowers x={26} y={287} width={30} />
      <Door x={-13} />
    </g>
  );
}

// The home of the airplane: a house with a big gate. It is open, because the airplane is out.
export function AirplaneHouse() {
  return (
    <g className="home-das">
      <path className="wall" d="M68 216L132 116L196 216V300H68z" />
      <path className="shade" d="M68 216H196V222H68z" />
      <Beams x={70.5} y={216.5} width={123} height={36} side={24} />
      <path className="beams" d="M97 172H167 M112 172V214 M152 172V214 M112 172L84 214 M152 172L180 214 M132 172V122" />
      <Window x={121} y={181} width={22} height={24} />
      <path className="roof-edge" d="M57 224L132 107L207 224" />
      <path className="wood" d="M84 300V274Q84 256 102 256H162Q180 256 180 274V300z" />
      <path className="room" d="M89 300V275Q89 261 103 261H161Q175 261 175 275V300z" />
      <path className="stripes" d="M96 266H168" />
    </g>
  );
}

export interface ShopProps {
  article: Article;
  noun: string;
  x: number;
  width: number;
  // Where the roof starts. A small number is a high house.
  top: number;
  pointed?: boolean;
}

// A shop with its name. The name and the sunshade have the colour of the article.
export function Shop({ article, noun, x, width, top, pointed = false }: ShopProps) {
  const right = x + width;
  const middle = x + width / 2;
  const color = `var(--${article})`;
  const tip = top - width * 0.6;
  const floors = Math.max(1, Math.round((216 - top) / 48));
  const floor = (216 - top) / floors;
  const stripes = Math.round((width - 8) / 11);
  const stripe = (width - 8) / stripes;

  return (
    <g className="shop">
      {pointed ? (
        <>
          <path className="wall" d={`M${x} ${top}L${middle} ${tip}L${right} ${top}z`} />
          <path className="beams" d={`M${middle} ${tip}V${top} M${x + width * 0.24} ${top}L${middle} ${tip + 14}L${right - width * 0.24} ${top}`} />
          <circle cx={middle} cy={top - width * 0.2} r="9" className="wood" />
          <circle cx={middle} cy={top - width * 0.2} r="6" className="glass" />
        </>
      ) : (
        <>
          <path className="tiles" d={`M${x - 6} ${top}l13 -34H${right - 7}l13 34z`} />
          <path className="tile-lines" d={`M${x - 2} ${top - 10}H${right + 2} M${x + 2} ${top - 21}H${right - 2}`} />
        </>
      )}
      <rect className="wall" x={x} y={top} width={width} height={GROUND - top} />
      <path className="shade" d={`M${x} ${top}H${right}V${top + 6}H${x}z`} />
      {Array.from({ length: floors }, (_, i) => (
        <g key={i}>
          <Beams x={x + 2.5} y={top + i * floor + 2.5} width={width - 5} height={floor} />
          <Window x={middle - 24} y={top + i * floor + 12} width={20} height={floor - 20} dark={(i + width) % 2 === 1} />
          <Window x={middle + 4} y={top + i * floor + 12} width={20} height={floor - 20} dark={i % 2 === 1} />
        </g>
      ))}
      {pointed && <path className="roof-edge" d={`M${x - 8} ${top + 10}L${middle} ${tip - 6}L${right + 8} ${top + 10}`} />}

      <Window x={x + 10} y={262} width={width - 54} height={30} />
      <Door x={right - 36} />
      <rect x={x + 4} y="222" width={width - 8} height="24" rx="3" fill={color} />
      <text className="street-text" x={middle} y="240" fontSize="17" lang="de">
        {article} {noun}
      </text>
      {Array.from({ length: stripes }, (_, i) => (
        <path
          key={i}
          d={`M${x + 4 + i * stripe} 246h${stripe}v9a${stripe / 2} ${stripe / 2} 0 0 1 ${-stripe} 0z`}
          fill={i % 2 ? 'var(--awning)' : color}
        />
      ))}
    </g>
  );
}
