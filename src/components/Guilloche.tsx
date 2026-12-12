import type { CSSProperties } from 'react';
import { bandPath, copyRotation, type Band } from '@/lib/guilloche';
import s from './Guilloche.module.css';

// Outermost band first. Tuned by eye; change the numbers and the rosette changes.
const BANDS: Band[] = [
  { radius: 438, amplitude: 34, lobes: 48, copies: 8 },
  { radius: 338, amplitude: 58, lobes: 20, copies: 14, ripple: { multiple: 3, amplitude: 9 } },
  { radius: 214, amplitude: 52, lobes: 14, copies: 12 },
  { radius: 104, amplitude: 46, lobes: 9, copies: 10, ripple: { multiple: 2, amplitude: 10 } },
];

const RINGS = [478, 398, 274, 156, 50];

// Two layers that turn in opposite directions. Each layer is its own <svg>,
// so the browser can rotate it on the compositor without redrawing the lines.
const LAYERS = [
  [0, 2],
  [1, 3],
];

type Props = {
  /** Unique per instance, because SVG ids are global to the page. */
  id: string;
  className?: string;
  /** Fan the copies out from a single line on load. */
  animated?: boolean;
  /**
   * Id of another rosette on the same page whose paths and gradient this one
   * should reuse, so the path data is only shipped once.
   */
  reuse?: string;
};

/**
 * A guilloché rosette: woven line-work generated from sine waves at build
 * time. Decorative.
 */
export function Guilloche({ id, className, animated = false, reuse }: Props) {
  const source = reuse ?? id;

  return (
    <div className={[s.wrap, animated ? s.animated : '', className].filter(Boolean).join(' ')} aria-hidden="true">
      {LAYERS.map((bands, layer) => (
        <svg key={layer} className={layer === 0 ? s.turn : s.turnBack} viewBox="-500 -500 1000 1000" focusable="false">
          {layer === 0 && !reuse ? (
            <defs>
              <linearGradient
                id={`${id}-iris`}
                gradientUnits="userSpaceOnUse"
                x1="-460"
                y1="-360"
                x2="460"
                y2="360"
              >
                <stop offset="0" style={{ stopColor: 'var(--r1)' }} />
                <stop offset="0.5" style={{ stopColor: 'var(--r2)' }} />
                <stop offset="1" style={{ stopColor: 'var(--r3)' }} />
              </linearGradient>
              {BANDS.map((band, i) => (
                <path key={i} id={`${id}-band-${i}`} d={bandPath(band)} vectorEffect="non-scaling-stroke" />
              ))}
            </defs>
          ) : null}

          <g fill="none" stroke={`url(#${source}-iris)`} strokeWidth="0.9">
            {layer === 0
              ? RINGS.map((r) => <circle key={r} r={r} className={s.ring} vectorEffect="non-scaling-stroke" />)
              : null}
            {bands.map((i) => {
              const band = BANDS[i];
              if (!band) return null;
              return (
                <g key={i}>
                  {Array.from({ length: band.copies }, (_, j) => (
                    <use
                      key={j}
                      href={`#${source}-band-${i}`}
                      className={s.copy}
                      style={
                        {
                          '--rot': `${copyRotation(band, j)}deg`,
                          '--delay': `${i * 160}ms`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </g>
              );
            })}
          </g>
        </svg>
      ))}
    </div>
  );
}
