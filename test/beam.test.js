import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as beam from '../src/index.js';

const close = (a, b, tol = 1e-9) => Math.abs(a - b) < tol;

test('reactions of a central load split evenly', () => {
  const { left, right } = beam.simpleSupportReactions(1000, 5, 10);
  assert.ok(close(left, 500));
  assert.ok(close(right, 500));
});

test('reactions of an off-centre load sum to the load', () => {
  const P = 1200;
  const { left, right } = beam.simpleSupportReactions(P, 3, 10);
  assert.ok(close(left + right, P));
  assert.ok(close(right, (P * 3) / 10));
});

test('load off the span is rejected', () => {
  assert.throws(() => beam.simpleSupportReactions(100, 12, 10), RangeError);
});

test('central point load: M_max = PL/4', () => {
  assert.ok(close(beam.simpleCenterMaxMoment(800, 6), 1200));
});

test('central point load deflection matches PL^3/48EI', () => {
  // P=1000 N, L=2 m, E=200 GPa, I=8e-6 m^4
  const d = beam.simpleCenterMaxDeflection(1000, 2, 200e9, 8e-6);
  assert.ok(close(d, (1000 * 8) / (48 * 200e9 * 8e-6), 1e-15));
});

test('UDL simple beam: 5wL^4/384EI and wL^2/8', () => {
  const w = 2000, L = 4, E = 210e9, I = 1.2e-5;
  assert.ok(close(beam.simpleUdlMaxMoment(w, L), (w * L * L) / 8));
  assert.ok(
    close(beam.simpleUdlMaxDeflection(w, L, E, I),
      (5 * w * L ** 4) / (384 * E * I), 1e-12),
  );
});

test('cantilever tip deflection = PL^3/3EI, moment = PL', () => {
  const P = 500, L = 3, E = 70e9, I = 4e-6;
  assert.ok(close(beam.cantileverEndLoadMoment(P, L), 1500));
  assert.ok(close(beam.cantileverEndLoadDeflection(P, L, E, I),
    (P * L ** 3) / (3 * E * I), 1e-12));
});

test('cantilever UDL tip deflection = wL^4/8EI', () => {
  const w = 300, L = 2.5, E = 200e9, I = 6e-6;
  assert.ok(close(beam.cantileverUdlDeflection(w, L, E, I),
    (w * L ** 4) / (8 * E * I), 1e-12));
});

test('section properties: rectangle and circle', () => {
  assert.ok(close(beam.rectangleI(0.1, 0.2), (0.1 * 0.2 ** 3) / 12));
  // circle d=0.05: pi*d^4/64
  assert.ok(close(beam.circleI(0.05), (Math.PI * 0.05 ** 4) / 64, 1e-18));
});

test('bending stress sigma = M c / I', () => {
  const M = 1200, I = beam.rectangleI(0.1, 0.2), c = 0.1;
  assert.ok(close(beam.bendingStress(M, I, c), (M * c) / I));
});
