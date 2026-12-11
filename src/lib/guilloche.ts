/**
 * Guilloché: the woven line-work engraved on cheques and banknotes.
 *
 * A band is one closed wave wrapped around a circle. Copying that wave and
 * shifting its phase a little each time produces the weave. A phase shift of
 * a wave on a circle is the same as rotating it, so each band needs a single
 * <path> and a handful of rotated <use> copies.
 */

export type Band = {
  /** Mean radius of the band. */
  radius: number;
  /** How far the wave swings either side of the radius. */
  amplitude: number;
  /** Number of waves around the circle. */
  lobes: number;
  /** Number of phase-shifted copies woven together. */
  copies: number;
  /** Optional second harmonic that adds a ripple to each wave. */
  ripple?: { multiple: number; amplitude: number };
};

const round = (n: number) => Math.round(n * 10) / 10;

export function bandPath(band: Band): string {
  const { radius, amplitude, lobes, ripple } = band;
  // Enough samples per wave for a smooth curve at hero size.
  const samples = Math.max(360, lobes * 24);
  let d = '';

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const r =
      radius +
      amplitude * Math.sin(lobes * t) +
      (ripple ? ripple.amplitude * Math.sin(ripple.multiple * lobes * t) : 0);
    d += `${i === 0 ? 'M' : 'L'}${round(r * Math.cos(t))} ${round(r * Math.sin(t))}`;
  }

  return `${d}Z`;
}

/** Rotation, in degrees, of copy `index` within a band. */
export function copyRotation(band: Band, index: number): number {
  const period = 360 / band.lobes;
  return Math.round(((period * index) / band.copies) * 1000) / 1000;
}
