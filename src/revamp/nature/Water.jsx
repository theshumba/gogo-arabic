import { conditions } from './field.js';
import { trainee } from './companion.js';
import { coatFilter } from './coats.js';
import { leadId } from './wildlife.js';
import { selectedTank } from './aquarium.js';
import { atlas } from './assets.js';
import { wildSprites } from './trailArt.js';
import { bugPicture, insectKind } from './insects.js';
const root = import.meta.env.BASE_URL;
const former = root + 'assets/opening/';
export function Sprite({ src, x, y, size = 16, height = size, filter, u = 0, v = 0 }) {
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={height}
      viewBox={[u, v, size, height].join(' ')}
      overflow="hidden"
    >
      <image style={filter ? { filter } : undefined} href={src} x="0" y="0" />
    </svg>
  );
}

export default function Water({ state: s, round, display = false, still = false, highlight }) {
  const { weather } = conditions(s);
  const tiles = Array.from({ length: 18 * 8 }, (_, i) => [i % 18, Math.floor(i / 18)]);
  const iTank = s.reserve.tankIndex;
  const friend = leadId(s);
  const butterfly = round?.bug && insectKind(round.id) === 'Butterfly';
  const fish = display ? selectedTank(s) : [s.site, s.site + 7, s.turn % 12];
  return (
    <svg
      className={'fg-water ' + (display ? 'fg-tank-' + iTank : 'fg-shore-' + s.site)}
      viewBox="0 0 288 128"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fg-deep" x2="0" y2="1">
          <stop stopColor="var(--fg-shallows)" stopOpacity=".6" />
          <stop offset=".72" stopColor="var(--fg-current)" stopOpacity=".7" />
          <stop offset="1" stopColor="var(--fg-depth)" stopOpacity=".8" />
        </linearGradient>
      </defs>
      {tiles.map(([x, y]) => (
        <Sprite
          key={x + '-' + y}
          src={former + 'pond9.png'}
          x={x * 16}
          y={y * 16}
          u={x === 0 ? 0 : x === 17 ? 32 : 16}
          v={y === 0 ? 0 : y === 7 ? 32 : 16}
        />
      ))}
      <rect x="6" y="16" width="276" height="106" fill="url(#fg-deep)" />
      {Array.from({ length: 60 }, (_, i) => (
        <rect
          key={i}
          x={8 + ((i * 19) % 259)}
          y={18 + ((i * 37) % 99)}
          width={(i % 8) + 2}
          height="1"
          fill="var(--fg-foam)"
          opacity={i % 3 === 0 ? 0.45 : 0.18}
        />
      ))}
      {[
        [7, 12],
        [22, 18],
        [258, 15],
        [238, 90],
        [29, 88],
        [251, 105],
        [65, 21],
      ].map(([x, y], i) => (
        <Sprite
          key={x}
          x={x}
          y={y}
          src={former + (i % 2 ? 'spring-lily.png' : 'spring-cattail.png')}
        />
      ))}
      {Array.from({ length: s.tended[s.site] }, (_, i) => (
        <Sprite key={i} x={62 + 14 * i} y={101} src={former + 'spring-cattail.png'} />
      ))}
      {display && (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={'M' + (18 + i * 52) + ' 119q-7 -8 -3 -17t-3 -12'}
              stroke="var(--fg-reef)"
              strokeWidth={3 + (i % 3)}
              fill="none"
              opacity=".7"
            />
          ))}
          {Array.from({ length: 26 }, (_, i) => (
            <circle
              key={i}
              cx={17 + ((i * 21) % 253)}
              cy={26 + ((i * 41) % 88)}
              r={(i % 3) + 0.5}
              fill="none"
              stroke="var(--fg-foam)"
              opacity=".4"
            />
          ))}
        </>
      )}
      {!display && [1, 3, 5].includes(s.site) && (
        <Sprite size={48} x={209} y={-5} src={root + atlas.boat} />
      )}
      {!display && s.site === 2 && <Sprite size={48} x={57} y={-40} src={former + 'palm.png'} />}
      {!display &&
        s.site === 4 &&
        [38, 72, 207, 224, 241].map((x) => (
          <Sprite key={x} x={x} y={89} src={former + 'spring-stone.png'} />
        ))}
      {fish.map((id, i) => (
        <g
          key={id + '-' + i}
          className={!still ? 'fg-fish' : ''}
          style={{ animationDuration: 4 + (id % 5) + 's', animationDelay: -i * 1.27 + 's' }}
        >
          <g
            transform={
              display
                ? 'translate(' + (46 + (i % 3) * 84) + ' ' + (32 + Math.floor(i / 3) * 46) + ')'
                : 'translate(' +
                  (40 + ((i * 53 + id * 11) % 185)) +
                  ' ' +
                  (30 + ((i * 23) % 62)) +
                  ')'
            }
          >
            {display && (
              <ellipse
                cx="8"
                cy="8"
                rx={5 + Math.round(s.guide[id].best / 10)}
                ry="9"
                fill="none"
                stroke={id === highlight ? 'var(--accent-light)' : 'var(--fg-foam)'}
                opacity={id === highlight ? 1 : 0.25}
              />
            )}
            <Sprite x={0} y={0} src={former + 'spring-fish.png'} />
            {display && (
              <text x="8" y="26" fontSize="7" textAnchor="middle" fill="var(--fg-foam)">
                {i + 1} · {s.guide[id].best}
              </text>
            )}
          </g>
        </g>
      ))}
      {weather === 'matar' && !display && (
        <g className={!still ? 'fg-drizzle' : ''}>
          {Array.from({ length: 53 }, (_, i) => (
            <path
              key={i}
              stroke="var(--fg-foam)"
              opacity=".7"
              d={'M' + (9 + ((i * 23) % 268)) + ' ' + ((i * 41) % 114) + 'l-1 4'}
            />
          ))}
        </g>
      )}
      {!display && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x="120"
              y={98 + 6 * i}
              width="48"
              height="6"
              fill="var(--p-gold)"
              stroke="var(--p-wood-soft)"
            />
          ))}
          {[120, 162].map((x) => (
            <rect
              key={x}
              x={x}
              y="94"
              width="6"
              height="14"
              fill="var(--surface-frame-soft)"
              stroke="var(--surface-frame)"
            />
          ))}
          <Sprite
            x={friend === 'camel' ? 120 : 128}
            y={77}
            size={friend === 'camel' ? 48 : 32}
            height={32}
            filter={coatFilter(friend, trainee(s, friend)?.coat)}
            src={root + atlas[wildSprites[friend]]}
          />
        </>
      )}
      {round && (
        <>
          <ellipse
            cx={2.88 * round.centre}
            cy={54}
            rx={2.88 * round.tolerance}
            ry="17"
            fill="none"
            stroke="var(--accent-light)"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <Sprite
            x={2.88 * round.centre - (butterfly ? 4 : 8)}
            y={butterfly ? 50 : 46}
            size={butterfly ? 8 : 16}
            src={round.bug ? root + atlas[bugPicture(round.id)] : former + 'spring-fish.png'}
            v={butterfly ? (round.id % 8) * 8 : 0}
          />
        </>
      )}
    </svg>
  );
}
