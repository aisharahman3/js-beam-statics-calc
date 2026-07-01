/**
 * beam-statics-calc
 * =================
 *
 * Closed-form results for the two classic determinate beam cases that show up
 * in every mechanics-of-materials course:
 *
 *   1. Simply supported beam (a pin + a roller).
 *   2. Cantilever beam (one fixed end).
 *
 * Sign convention: downward loads are positive, deflection is reported as a
 * positive magnitude (sag). Consistent units are the caller's responsibility;
 * if you feed newtons, metres and pascals you get metres of deflection back.
 *
 * References:
 *   - Gere & Goodno, "Mechanics of Materials", Appendix G (beam tables).
 *   - Roark's Formulas for Stress and Strain, Table 8.1.
 */

'use strict';

/**
 * Reactions of a simply supported beam under a single point load.
 *
 * @param {number} P  point load
 * @param {number} a  distance of the load from the left support
 * @param {number} L  span between supports
 * @returns {{ left: number, right: number }} support reactions
 */
export function simpleSupportReactions(P, a, L) {
  if (a < 0 || a > L) throw new RangeError('load must sit on the span');
  const right = (P * a) / L;
  return { left: P - right, right };
}

/**
 * Maximum bending moment of a simply supported beam with a central point load.
 * M_max = P L / 4, occurring at mid-span.
 */
export function simpleCenterMaxMoment(P, L) {
  return (P * L) / 4;
}

/**
 * Maximum deflection of a simply supported beam, central point load.
 * delta_max = P L^3 / (48 E I).
 *
 * @param {number} P  load
 * @param {number} L  span
 * @param {number} E  Young's modulus
 * @param {number} I  second moment of area
 */
export function simpleCenterMaxDeflection(P, L, E, I) {
  return (P * L * L * L) / (48 * E * I);
}

/**
 * Maximum deflection of a simply supported beam under a uniformly distributed
 * load w (force per unit length):  delta_max = 5 w L^4 / (384 E I).
 */
export function simpleUdlMaxDeflection(w, L, E, I) {
  return (5 * w * Math.pow(L, 4)) / (384 * E * I);
}

/** Mid-span moment for a UDL on a simple beam: w L^2 / 8. */
export function simpleUdlMaxMoment(w, L) {
  return (w * L * L) / 8;
}

/**
 * Tip deflection of a cantilever with a point load at the free end.
 * delta = P L^3 / (3 E I).
 */
export function cantileverEndLoadDeflection(P, L, E, I) {
  return (P * L * L * L) / (3 * E * I);
}

/** Fixed-end (max) moment of an end-loaded cantilever: P L. */
export function cantileverEndLoadMoment(P, L) {
  return P * L;
}

/**
 * Tip deflection of a cantilever under a uniformly distributed load.
 * delta = w L^4 / (8 E I).
 */
export function cantileverUdlDeflection(w, L, E, I) {
  return (w * Math.pow(L, 4)) / (8 * E * I);
}

/**
 * Section modulus S = I / c, then bending stress sigma = M / S.
 * `c` is the distance from the neutral axis to the extreme fibre.
 */
export function bendingStress(M, I, c) {
  return (M * c) / I;
}

/**
 * Second moment of area of a solid rectangular cross-section about its
 * horizontal centroidal axis: I = b h^3 / 12.
 */
export function rectangleI(b, h) {
  return (b * Math.pow(h, 3)) / 12;
}

/** Second moment of area of a solid circular section: I = pi d^4 / 64. */
export function circleI(d) {
  return (Math.PI * Math.pow(d, 4)) / 64;
}
