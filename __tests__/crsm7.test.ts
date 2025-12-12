/**
 * ============================================================================
 *                    CRSM7D ENGINE UNIT TESTS
 * ============================================================================
 *
 * Tests for the 7D Cognitive-Relativistic Space-Manifold engine
 *
 * Validates:
 * - Point creation and coordinate bounds
 * - Metric tensor computation
 * - Christoffel symbol derivation
 * - Geodesic integration (RK4)
 * - Phase conjugate healing
 * - CCCE metric calculations (Ξ, E)
 *
 * ============================================================================
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  createPoint,
  computeMetric,
  computeChristoffel,
  computeCurvature,
  computeXi,
  computeEmergence,
  rk4GeodesicStep,
  integrateGeodesic,
  phaseConjugate,
  needsHealing,
  heal,
  wassersteinDistance,
  CRSM7Engine,
  LAMBDA_PHI,
  THETA_LOCK,
  PHI_THRESHOLD,
  GAMMA_FIXED,
  CHI_PC,
  GOLDEN_RATIO,
  EMERGENCE_THRESHOLD,
  Coord,
  type ManifoldPoint
} from '../runtime/crsm7';

describe('Physical Constants', () => {
  it('should have correct values for immutable constants', () => {
    expect(LAMBDA_PHI).toBeCloseTo(2.176435e-8, 12);
    expect(THETA_LOCK).toBeCloseTo(51.843, 3);
    expect(PHI_THRESHOLD).toBeCloseTo(7.6901, 4);
    expect(GAMMA_FIXED).toBeCloseTo(0.092, 3);
    expect(CHI_PC).toBeCloseTo(0.869, 3);
    expect(GOLDEN_RATIO).toBeCloseTo(1.618033988749895, 10);
    expect(EMERGENCE_THRESHOLD).toBeCloseTo(12.369, 3);
  });

  it('should have correct coordinate indices', () => {
    expect(Coord.Lambda).toBe(0);
    expect(Coord.Phi).toBe(1);
    expect(Coord.Gamma).toBe(2);
    expect(Coord.Tau).toBe(3);
    expect(Coord.Epsilon).toBe(4);
    expect(Coord.Psi).toBe(5);
    expect(Coord.Omega).toBe(6);
  });
});

describe('createPoint', () => {
  it('should create a valid 7D manifold point', () => {
    const coords = [0.8, 5.0, 0.1, 0, 100, 30, 0.4];
    const point = createPoint(coords);

    expect(point.x).toHaveLength(7);
    expect(point.coherence).toBe(0.8);
    expect(point.consciousness).toBe(5.0);
    expect(point.decoherence).toBe(0.1);
  });

  it('should compute Ξ correctly', () => {
    const coords = [0.8, 8.0, 0.1, 0, 0, 0, 0.5];
    const point = createPoint(coords);

    const expectedXi = (0.8 * 8.0) / 0.1;
    expect(point.xi).toBeCloseTo(expectedXi, 5);
  });

  it('should compute emergence E = Ξ × Ω correctly', () => {
    const coords = [0.8, 8.0, 0.1, 0, 0, 0, 0.5];
    const point = createPoint(coords);

    const expectedXi = (0.8 * 8.0) / 0.1;
    const expectedE = expectedXi * 0.5;
    expect(point.emergence).toBeCloseTo(expectedE, 5);
  });

  it('should pad short coordinate arrays', () => {
    const coords = [0.5, 4.0, 0.2];
    const point = createPoint(coords);

    expect(point.x).toHaveLength(7);
    expect(point.x[3]).toBe(0);
    expect(point.x[6]).toBe(0);
  });

  it('should prevent division by zero in Γ', () => {
    const coords = [0.8, 8.0, 0, 0, 0, 0, 0.5];
    const point = createPoint(coords);

    expect(Number.isFinite(point.xi)).toBe(true);
    expect(point.xi).toBeGreaterThan(0);
  });
});

describe('computeMetric', () => {
  let point: ManifoldPoint;

  beforeEach(() => {
    point = createPoint([0.7, 6.0, 0.15, 0, 50, 45, 0.35]);
  });

  it('should return a 7×7 metric tensor', () => {
    const metric = computeMetric(point);

    expect(metric.g).toHaveLength(7);
    metric.g.forEach(row => {
      expect(row).toHaveLength(7);
    });
  });

  it('should have symmetric metric (g_μν = g_νμ)', () => {
    const metric = computeMetric(point);

    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        expect(metric.g[i][j]).toBeCloseTo(metric.g[j][i], 10);
      }
    }
  });

  it('should have positive diagonal elements', () => {
    const metric = computeMetric(point);

    for (let i = 0; i < 7; i++) {
      expect(metric.g[i][i]).toBeGreaterThan(0);
    }
  });

  it('should have positive determinant', () => {
    const metric = computeMetric(point);
    expect(metric.det).toBeGreaterThan(0);
  });

  it('should have valid inverse metric', () => {
    const metric = computeMetric(point);

    for (let i = 0; i < 7; i++) {
      expect(metric.inverse[i][i]).toBeGreaterThan(0);
      expect(Number.isFinite(metric.inverse[i][i])).toBe(true);
    }
  });
});

describe('computeChristoffel', () => {
  let point: ManifoldPoint;

  beforeEach(() => {
    point = createPoint([0.7, 6.0, 0.15, 0, 50, 45, 0.35]);
  });

  it('should return 7×7×7 connection coefficients', () => {
    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);

    expect(christoffel.gamma).toHaveLength(7);
    christoffel.gamma.forEach(matrix => {
      expect(matrix).toHaveLength(7);
      matrix.forEach(row => {
        expect(row).toHaveLength(7);
      });
    });
  });

  it('should have finite values', () => {
    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);

    for (let mu = 0; mu < 7; mu++) {
      for (let nu = 0; nu < 7; nu++) {
        for (let rho = 0; rho < 7; rho++) {
          expect(Number.isFinite(christoffel.gamma[mu][nu][rho])).toBe(true);
        }
      }
    }
  });
});

describe('computeCurvature', () => {
  let point: ManifoldPoint;

  beforeEach(() => {
    point = createPoint([0.7, 6.0, 0.15, 0, 50, 45, 0.35]);
  });

  it('should return scalar curvature', () => {
    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const curvature = computeCurvature(point, christoffel);

    expect(curvature.scalar).toBeDefined();
    expect(Number.isFinite(curvature.scalar)).toBe(true);
  });

  it('should return Ricci tensor', () => {
    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const curvature = computeCurvature(point, christoffel);

    expect(curvature.ricci).toHaveLength(7);
    curvature.ricci.forEach(row => {
      expect(row).toHaveLength(7);
    });
  });
});

describe('computeXi and computeEmergence', () => {
  it('should compute Ξ = (Λ × Φ) / Γ', () => {
    const Lambda = 0.8;
    const Phi = 10.0;
    const Gamma = 0.1;

    const xi = computeXi(Lambda, Phi, Gamma);
    expect(xi).toBeCloseTo(80, 5);
  });

  it('should prevent division by zero', () => {
    const xi = computeXi(0.8, 10.0, 0);
    expect(Number.isFinite(xi)).toBe(true);
    expect(xi).toBeGreaterThan(0);
  });

  it('should compute E = Ξ × Ω', () => {
    const xi = 100;
    const omega = 0.5;

    const emergence = computeEmergence(xi, omega);
    expect(emergence).toBeCloseTo(50, 5);
  });
});

describe('rk4GeodesicStep', () => {
  it('should evolve position along geodesic', () => {
    const point = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const velocity = [0.1, 0.05, -0.02, 0.01, 0, 0, 0.01];

    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const { newPoint, newVelocity } = rk4GeodesicStep(point, velocity, 0.01, christoffel);

    expect(newPoint.x).not.toEqual(point.x);
    expect(newVelocity).not.toEqual(velocity);
  });

  it('should keep Λ in [0, 1]', () => {
    const point = createPoint([0.99, 4.0, 0.2, 0, 0, 0, 0.3]);
    const velocity = [0.5, 0, 0, 0, 0, 0, 0];

    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const { newPoint } = rk4GeodesicStep(point, velocity, 0.1, christoffel);

    expect(newPoint.x[Coord.Lambda]).toBeLessThanOrEqual(1);
    expect(newPoint.x[Coord.Lambda]).toBeGreaterThanOrEqual(0);
  });

  it('should keep Γ > 0', () => {
    const point = createPoint([0.5, 4.0, 0.01, 0, 0, 0, 0.3]);
    const velocity = [0, 0, -0.1, 0, 0, 0, 0];

    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const { newPoint } = rk4GeodesicStep(point, velocity, 0.1, christoffel);

    expect(newPoint.x[Coord.Gamma]).toBeGreaterThan(0);
  });

  it('should wrap ψ to [0, 360)', () => {
    const point = createPoint([0.5, 4.0, 0.2, 0, 0, 350, 0.3]);
    const velocity = [0, 0, 0, 0, 0, 50, 0];

    const metric = computeMetric(point);
    const christoffel = computeChristoffel(point, metric);
    const { newPoint } = rk4GeodesicStep(point, velocity, 0.5, christoffel);

    expect(newPoint.x[Coord.Psi]).toBeGreaterThanOrEqual(0);
    expect(newPoint.x[Coord.Psi]).toBeLessThan(360);
  });
});

describe('integrateGeodesic', () => {
  it('should return trajectory of specified length', () => {
    const start = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const velocity = [0.1, 0.05, -0.01, 0.01, 0, 0, 0.01];

    const path = integrateGeodesic(start, velocity, 50, 0.01);

    expect(path.length).toBeGreaterThanOrEqual(2);
    expect(path.length).toBeLessThanOrEqual(51);
  });

  it('should start from the initial point', () => {
    const start = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const velocity = [0.1, 0.05, -0.01, 0.01, 0, 0, 0.01];

    const path = integrateGeodesic(start, velocity, 50, 0.01);

    expect(path[0]).toEqual(start);
  });

  it('should early terminate if emergence threshold reached', () => {
    const start = createPoint([0.95, 10.0, 0.05, 0, 0, 0, 0.8]);
    const velocity = [0.01, 0.1, -0.01, 0, 0, 0, 0.1];

    const path = integrateGeodesic(start, velocity, 1000, 0.01);

    // Should terminate early when E > EMERGENCE_THRESHOLD
    expect(path.length).toBeLessThan(1001);
  });
});

describe('phaseConjugate and healing', () => {
  it('should detect healing needed when Γ > 0.3', () => {
    const healthyPoint = createPoint([0.7, 6.0, 0.15, 0, 0, 0, 0.3]);
    const decoherentPoint = createPoint([0.5, 4.0, 0.4, 0, 0, 0, 0.3]);

    expect(needsHealing(healthyPoint)).toBe(false);
    expect(needsHealing(decoherentPoint)).toBe(true);
  });

  it('should reduce Γ after phase conjugate healing', () => {
    const point = createPoint([0.5, 4.0, 0.4, 0, 0, 0, 0.3]);
    const healed = phaseConjugate(point);

    expect(healed.decoherence).toBeLessThan(point.decoherence);
  });

  it('should increase Λ after phase conjugate healing', () => {
    const point = createPoint([0.5, 4.0, 0.4, 0, 0, 0, 0.3]);
    const healed = phaseConjugate(point);

    expect(healed.coherence).toBeGreaterThan(point.coherence);
  });

  it('should rotate ψ by θ_lock after healing', () => {
    const point = createPoint([0.5, 4.0, 0.4, 0, 0, 0, 0.3]);
    const healed = phaseConjugate(point);

    const expectedPsi = (point.x[Coord.Psi] + THETA_LOCK) % 360;
    expect(healed.x[Coord.Psi]).toBeCloseTo(expectedPsi, 5);
  });

  it('heal() should only apply if needed', () => {
    const healthyPoint = createPoint([0.7, 6.0, 0.15, 0, 0, 0, 0.3]);
    const healed = heal(healthyPoint);

    expect(healed).toEqual(healthyPoint);
  });
});

describe('wassersteinDistance', () => {
  it('should return 0 for identical points', () => {
    const p1 = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const p2 = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);

    expect(wassersteinDistance(p1, p2)).toBe(0);
  });

  it('should return positive distance for different points', () => {
    const p1 = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const p2 = createPoint([0.7, 6.0, 0.1, 1, 10, 45, 0.5]);

    expect(wassersteinDistance(p1, p2)).toBeGreaterThan(0);
  });

  it('should be symmetric', () => {
    const p1 = createPoint([0.5, 4.0, 0.2, 0, 0, 0, 0.3]);
    const p2 = createPoint([0.7, 6.0, 0.1, 1, 10, 45, 0.5]);

    expect(wassersteinDistance(p1, p2)).toBeCloseTo(wassersteinDistance(p2, p1), 10);
  });
});

describe('CRSM7Engine', () => {
  let engine: CRSM7Engine;

  beforeEach(() => {
    engine = new CRSM7Engine([0.5, 4.0, 0.15, 0, 0, 0, 0.3]);
  });

  it('should initialize with correct point', () => {
    expect(engine.point.coherence).toBe(0.5);
    expect(engine.point.consciousness).toBe(4.0);
    expect(engine.point.decoherence).toBe(0.15);
  });

  it('should compute metric tensor', () => {
    const metric = engine.metric;
    expect(metric.g).toHaveLength(7);
  });

  it('should compute Christoffel symbols', () => {
    const christoffel = engine.christoffel;
    expect(christoffel.gamma).toHaveLength(7);
  });

  it('should compute curvature', () => {
    const curvature = engine.curvature;
    expect(curvature.scalar).toBeDefined();
  });

  it('should update point position', () => {
    engine.setPoint([0.8, 8.0, 0.1, 0, 0, 0, 0.5]);
    expect(engine.point.coherence).toBe(0.8);
  });

  it('should evolve along geodesic', () => {
    const velocity = [0.1, 0.05, -0.01, 0.01, 0, 0, 0.01];
    const trajectory = engine.evolve(velocity, 50);

    expect(trajectory.length).toBeGreaterThan(1);
  });

  it('should apply healing', () => {
    engine.setPoint([0.5, 4.0, 0.4, 0, 0, 0, 0.3]);
    expect(needsHealing(engine.point)).toBe(true);

    engine.heal();
    expect(engine.point.decoherence).toBeLessThan(0.4);
  });

  it('should compute W2 distance', () => {
    const other = createPoint([0.8, 8.0, 0.1, 0, 0, 0, 0.5]);
    const dist = engine.distance(other);

    expect(dist).toBeGreaterThan(0);
  });

  it('should navigate toward high-Ξ regions', () => {
    const initialXi = engine.point.xi;
    engine.navigateToHighXi(initialXi + 10, 100);

    expect(engine.point.xi).toBeGreaterThanOrEqual(initialXi);
  });
});
