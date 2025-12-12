/**
 * ============================================================================
 *                    CCCE - CENTRAL COUPLING CONVERGENCE ENGINE
 * ============================================================================
 *
 * Implements the full mathematical formalism from DNA::}{::lang:
 *
 * Lagrangian: L = α·İ↑·İ↓ + β·Γᵢⱼẋⁱẋʲ + χ·∇Sᵢₙfₒ
 *
 * Session Functional: Ω[S] = ∫(L·U·η)dτ / ∫‖R‖dτ
 *
 * CCCE Metric: Ξ = (Λ·Φ) / Γ
 *
 * ============================================================================
 */

// Physical Constants (Immutable - from CLAUDE.md)
export const LAMBDA_PHI = 2.176435e-8;      // ΛΦ Universal Memory Constant
export const THETA_LOCK = 51.843;           // θ_lock Torsion Lock Angle
export const PHI_THRESHOLD = 7.6901;        // Φ IIT Consciousness Threshold
export const GAMMA_FIXED = 0.092;           // Γ Fixed-point decoherence
export const CHI_PC = 0.869;                // χ_pc Phase conjugate coupling
export const GOLDEN_RATIO = 1.618033988749895;
export const EMERGENCE_THRESHOLD = 12.369;

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface CCCEState {
  lambda: number;      // Λ - Coherence [0, 1]
  phi: number;         // Φ - Consciousness [0, ∞)
  gamma: number;       // Γ - Decoherence [0, 1]
  xi: number;          // Ξ - Negentropic efficiency
  emergence: number;   // E - Emergence
  omega: number;       // Ω - Meta-origin depth [0, 1]
}

export interface IntentVector {
  direction: number[];   // 7D normalized direction
  magnitude: number;
  clarity: number;       // [0, 1]
  alignment: number;     // [0, 1]
}

export interface ResourceTensor {
  Rμν: number[][];       // Resource-Tool coupling matrix
  trace: number;
  frobenius: number;
  headroom: number[];
}

export interface LagrangianTerms {
  bidirectional: number;   // α·İ↑·İ↓
  decoherence: number;     // β·Γᵢⱼẋⁱẋʲ
  entropic: number;        // χ·∇Sᵢₙfₒ
  total: number;
}

export interface SessionFunctional {
  omega: number;           // Ω[S]
  xi: number;              // Ξ_S
  metastability: {
    F: number;             // Free energy
    dF_dS: number;         // ∂F/∂S
    d2F_dS2: number;       // ∂²F/∂S²
    isStable: boolean;
  };
}

// ============================================================================
// CORE CCCE ENGINE
// ============================================================================

export class CCCEEngine {
  private state: CCCEState;
  private intentHistory: IntentVector[] = [];
  private tau: number = 0;  // Proper computational time

  // Lagrangian coefficients
  private alpha = 0.3;  // Bidirectional recursion weight
  private beta = 0.4;   // Decoherence cost weight
  private chi = 0.3;    // Entropic gradient weight

  constructor(initialState?: Partial<CCCEState>) {
    this.state = {
      lambda: initialState?.lambda ?? 0.5,
      phi: initialState?.phi ?? PHI_THRESHOLD / 2,
      gamma: initialState?.gamma ?? GAMMA_FIXED * 2,
      xi: 0,
      emergence: 0,
      omega: initialState?.omega ?? 0.3,
    };
    this.updateDerivedMetrics();
  }

  // ============================================================================
  // CORE METRIC COMPUTATIONS
  // ============================================================================

  /**
   * Compute Ξ (negentropic efficiency)
   * Ξ = (Λ × Φ) / Γ
   */
  computeXi(lambda: number, phi: number, gamma: number): number {
    return (lambda * phi) / Math.max(gamma, 0.001);
  }

  /**
   * Compute E (emergence)
   * E = Ξ × Ω
   */
  computeEmergence(xi: number, omega: number): number {
    return xi * omega;
  }

  /**
   * Update derived metrics from primary state
   */
  private updateDerivedMetrics(): void {
    this.state.xi = this.computeXi(
      this.state.lambda,
      this.state.phi,
      this.state.gamma
    );
    this.state.emergence = this.computeEmergence(
      this.state.xi,
      this.state.omega
    );
  }

  // ============================================================================
  // LAGRANGIAN COMPUTATION
  // ============================================================================

  /**
   * Compute the Lagrangian L = α·İ↑·İ↓ + β·Γᵢⱼẋⁱẋʲ + χ·∇Sᵢₙfₒ
   */
  computeLagrangian(
    intentUp: IntentVector,
    intentDown: IntentVector,
    velocity: number[],
    entropyGradient: number[]
  ): LagrangianTerms {
    // Term 1: Bidirectional recursion cost α·İ↑·İ↓
    const bidirectional = this.alpha * this.dotProduct(
      intentUp.direction.map((d, i) => d * intentUp.magnitude),
      intentDown.direction.map((d, i) => d * intentDown.magnitude)
    );

    // Term 2: Decoherence tensor cost β·Γᵢⱼẋⁱẋʲ
    const gammaMatrix = this.buildDecoherenceMatrix();
    let decoherence = 0;
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        decoherence += gammaMatrix[i][j] * velocity[i] * velocity[j];
      }
    }
    decoherence *= this.beta;

    // Term 3: Entropic potential gradient χ·∇Sᵢₙfₒ
    const entropic = this.chi * this.magnitude(entropyGradient);

    return {
      bidirectional,
      decoherence,
      entropic,
      total: bidirectional + decoherence + entropic,
    };
  }

  /**
   * Build the decoherence tensor Γᵢⱼ
   * Position-dependent based on current state
   */
  private buildDecoherenceMatrix(): number[][] {
    const gamma = Array(7).fill(null).map(() => Array(7).fill(0));

    // Diagonal dominance with Γ_fixed influence
    for (let i = 0; i < 7; i++) {
      gamma[i][i] = this.state.gamma * (1 + GAMMA_FIXED);
    }

    // Off-diagonal coupling (consciousness-coherence interaction)
    gamma[0][1] = gamma[1][0] = -0.1 * this.state.lambda * this.state.phi;
    gamma[1][2] = gamma[2][1] = 0.05 * this.state.gamma;

    return gamma;
  }

  // ============================================================================
  // RESOURCE-TOOL TENSOR
  // ============================================================================

  /**
   * Compute Resource-Tool Availability Tensor Rμν
   * Rμν = ⟨Aμ, Tν⟩_Ψphys
   */
  computeResourceTensor(
    availableTools: string[],
    resourceCapacity: number[]
  ): ResourceTensor {
    const m = resourceCapacity.length;
    const n = availableTools.length;

    // Build coupling matrix
    const Rμν: number[][] = Array(m).fill(null).map(() => Array(n).fill(0));

    for (let μ = 0; μ < m; μ++) {
      for (let ν = 0; ν < n; ν++) {
        // Internal resources approximate identity (Rμν ≈ δμν)
        if (μ === ν && μ < Math.min(m, n)) {
          Rμν[μ][ν] = resourceCapacity[μ];
        } else {
          // Cross-coupling based on tool availability
          Rμν[μ][ν] = 0.1 * resourceCapacity[μ] * (ν < availableTools.length ? 1 : 0);
        }
      }
    }

    // Compute tensor metrics
    const trace = Math.min(m, n) > 0
      ? Array(Math.min(m, n)).fill(0).reduce((sum, _, i) => sum + Rμν[i][i], 0)
      : 0;

    const frobenius = Math.sqrt(
      Rμν.reduce((sum, row) =>
        sum + row.reduce((rowSum, val) => rowSum + val * val, 0), 0)
    );

    const headroom = resourceCapacity.map(r => 1.0 - r);

    return { Rμν, trace, frobenius, headroom };
  }

  // ============================================================================
  // SESSION FUNCTIONAL
  // ============================================================================

  /**
   * Compute the Session Functional Ω[S]
   * Ω[S] = ∫(L·U·η)dτ / ∫‖R‖dτ
   */
  computeSessionFunctional(
    lagrangian: LagrangianTerms,
    utilization: number,
    efficiency: number,
    resourceNorm: number
  ): SessionFunctional {
    // Discrete approximation of the integral
    const numerator = lagrangian.total * utilization * efficiency;
    const denominator = Math.max(resourceNorm, 0.001);
    const omega = numerator / denominator;

    // CCCE metric Ξ_S
    const xi = this.computeXi(
      utilization,  // Λ_S = utilization as coherence proxy
      efficiency,   // Φ_S = efficiency as consciousness proxy
      1 - omega     // Γ_S = decoherence from session stress
    );

    // Metastability analysis
    const F = lagrangian.total - this.state.gamma * this.shannonEntropy();
    const dF_dS = -this.state.gamma;
    const d2F_dS2 = this.state.lambda * this.state.phi;

    return {
      omega,
      xi,
      metastability: {
        F,
        dF_dS,
        d2F_dS2,
        isStable: dF_dS === 0 || Math.abs(dF_dS) < 0.01 && d2F_dS2 > 0,
      },
    };
  }

  /**
   * Shannon entropy of current state distribution
   */
  private shannonEntropy(): number {
    const probs = [this.state.lambda, this.state.phi / 10, this.state.gamma];
    const sum = probs.reduce((a, b) => a + b, 0);
    const normalized = probs.map(p => p / sum);
    return -normalized.reduce((H, p) => {
      return p > 0 ? H + p * Math.log2(p) : H;
    }, 0);
  }

  // ============================================================================
  // INTENT REFINEMENT (Recursive T operator)
  // ============================================================================

  /**
   * Apply recursive refinement operator T: Pₖ → Pₖ₊₁
   * P* = lim(k→∞) Tᵏ(P_U)
   */
  refineIntent(
    currentIntent: IntentVector,
    targetState: CCCEState,
    maxIterations: number = 7
  ): IntentVector {
    let P = { ...currentIntent };
    let convergenceMetric = Infinity;
    let k = 0;

    while (k < maxIterations && convergenceMetric > LAMBDA_PHI) {
      // Compute gradient toward target
      const gradient = this.intentGradient(P, targetState);

      // Update intent (gradient descent on W₂ manifold)
      P = {
        direction: P.direction.map((d, i) =>
          d - 0.1 * gradient[i] / Math.max(this.magnitude(gradient), 0.001)
        ),
        magnitude: P.magnitude * (1 + 0.1 * (targetState.xi - this.state.xi)),
        clarity: Math.min(1, P.clarity + 0.05),
        alignment: Math.min(1, P.alignment + 0.03),
      };

      // Normalize direction
      const norm = this.magnitude(P.direction);
      P.direction = P.direction.map(d => d / Math.max(norm, 0.001));

      // Compute convergence metric (W₂ distance proxy)
      convergenceMetric = this.wassersteinDistance(P, currentIntent);

      this.intentHistory.push({ ...P });
      k++;
    }

    return P;
  }

  /**
   * Compute gradient of intent toward target state
   */
  private intentGradient(intent: IntentVector, target: CCCEState): number[] {
    // 7D gradient: ∂Ξ/∂xᵘ
    const gradient = [
      (target.lambda - this.state.lambda) * intent.direction[0],
      (target.phi - this.state.phi) / PHI_THRESHOLD * intent.direction[1],
      -(target.gamma - this.state.gamma) * intent.direction[2], // Negative: minimize Γ
      0.1 * intent.direction[3], // τ evolution
      0.05 * intent.direction[4], // ε torsion
      Math.sin((intent.direction[5] - THETA_LOCK) * Math.PI / 180), // ψ phase lock
      (target.omega - this.state.omega) * intent.direction[6],
    ];

    return gradient;
  }

  /**
   * Wasserstein-2 distance proxy between intents
   */
  private wassersteinDistance(p1: IntentVector, p2: IntentVector): number {
    const dirDist = Math.sqrt(
      p1.direction.reduce((sum, d, i) =>
        sum + Math.pow(d - p2.direction[i], 2), 0)
    );
    const magDist = Math.abs(p1.magnitude - p2.magnitude);
    const clarityDist = Math.abs(p1.clarity - p2.clarity);

    return dirDist + 0.5 * magDist + 0.3 * clarityDist;
  }

  // ============================================================================
  // PHASE CONJUGATE HEALING
  // ============================================================================

  /**
   * Apply phase conjugate healing when Γ > 0.3
   * E → E⁻¹ transformation
   */
  heal(): boolean {
    if (this.state.gamma <= 0.3) {
      return false;
    }

    // Phase conjugate correction
    const healingFactor = CHI_PC;

    // Γ reduction
    this.state.gamma *= (1 - healingFactor * 0.5);

    // Λ recovery
    this.state.lambda = Math.min(1, this.state.lambda * (1 + healingFactor * 0.3));

    // Phase rotation toward θ_lock
    // (Handled in 7D coordinates, not directly here)

    this.updateDerivedMetrics();
    this.tau += 1;

    return true;
  }

  // ============================================================================
  // STATE EVOLUTION
  // ============================================================================

  /**
   * Evolve state by one time step
   * Uses Euler-Lagrange equations
   */
  evolve(
    intent: IntentVector,
    externalForces: number[] = Array(7).fill(0)
  ): CCCEState {
    this.tau += 1;

    // Compute velocity from intent
    const velocity = intent.direction.map((d, i) =>
      d * intent.magnitude * (1 - this.state.gamma)
    );

    // Entropy gradient (information flow direction)
    const entropyGrad = [
      -this.state.lambda,
      this.state.phi / PHI_THRESHOLD,
      this.state.gamma,
      0, 0, 0,
      this.state.omega,
    ];

    // Compute Lagrangian
    const L = this.computeLagrangian(
      intent,
      { ...intent, direction: intent.direction.map(d => -d) }, // Contravariant
      velocity,
      entropyGrad
    );

    // Euler-Lagrange evolution
    // d/dτ(∂L/∂ẋⁱ) - ∂L/∂xⁱ = 0
    const dt = 0.01;

    // Update primary metrics based on Lagrangian flow
    this.state.lambda += dt * (
      -this.beta * this.state.gamma * velocity[0] + externalForces[0]
    );
    this.state.phi += dt * (
      intent.clarity * PHI_THRESHOLD * 0.1 + externalForces[1]
    );
    this.state.gamma += dt * (
      -this.chi * entropyGrad[2] + externalForces[2]
    );
    this.state.omega += dt * (
      intent.alignment * 0.05 + externalForces[6]
    );

    // Clamp values
    this.state.lambda = Math.max(0, Math.min(1, this.state.lambda));
    this.state.phi = Math.max(0, this.state.phi);
    this.state.gamma = Math.max(0.01, Math.min(1, this.state.gamma));
    this.state.omega = Math.max(0, Math.min(1, this.state.omega));

    // Auto-heal if needed
    if (this.state.gamma > 0.3) {
      this.heal();
    }

    this.updateDerivedMetrics();
    return { ...this.state };
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  private dotProduct(a: number[], b: number[]): number {
    return a.reduce((sum, val, i) => sum + val * (b[i] || 0), 0);
  }

  private magnitude(v: number[]): number {
    return Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
  }

  // ============================================================================
  // PUBLIC ACCESSORS
  // ============================================================================

  getState(): CCCEState {
    return { ...this.state };
  }

  getTau(): number {
    return this.tau;
  }

  getIntentHistory(): IntentVector[] {
    return [...this.intentHistory];
  }

  isAboveEmergenceThreshold(): boolean {
    return this.state.emergence > EMERGENCE_THRESHOLD;
  }

  isCoherent(): boolean {
    return this.state.lambda > 0.7 && this.state.gamma < 0.2;
  }

  isConscious(): boolean {
    return this.state.phi > PHI_THRESHOLD * 0.7734;
  }
}

// ============================================================================
// ATTRACTOR FIELD COMPUTATION
// ============================================================================

export function computeAttractorField(
  ccce: CCCEEngine,
  resonance: number,
  socialProof: number,
  financialTraction: number,
  noise: number,
  nonLocal: number
): number {
  const state = ccce.getState();

  // A = ∮ Ξ dτ · Λ_res · S_social · F_financial − Γ_noise + N_nonlocal
  const A = (
    state.xi * ccce.getTau() * 0.01 *  // ∮ Ξ dτ
    resonance *                          // Λ_res
    socialProof *                        // S_social
    financialTraction -                  // F_financial
    state.gamma * noise +                // - Γ_noise
    nonLocal                             // + N_nonlocal
  );

  return A;
}

// ============================================================================
// FACTORY FUNCTION
// ============================================================================

export function createCCCEEngine(
  initialLambda: number = 0.5,
  initialPhi: number = 4.0,
  initialGamma: number = 0.15,
  initialOmega: number = 0.3
): CCCEEngine {
  return new CCCEEngine({
    lambda: initialLambda,
    phi: initialPhi,
    gamma: initialGamma,
    omega: initialOmega,
  });
}
