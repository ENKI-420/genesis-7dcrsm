/**
 * ============================================================================
 *                    API: CCCE Stream - Server-Sent Events
 * ============================================================================
 *
 * Real-time streaming of CCCE metrics via Server-Sent Events (SSE)
 *
 * The stream continuously evolves the CCCE state and broadcasts:
 * - Current state (Λ, Φ, Γ, Ξ, E, Ω)
 * - Diagnostics (coherence, consciousness, emergence)
 * - Attractor field strength
 *
 * Usage: EventSource('/api/ccce/stream?sessionId=xxx')
 *
 * ============================================================================
 */

import { NextRequest } from 'next/server';
import {
  CCCEEngine,
  createCCCEEngine,
  computeAttractorField,
  PHI_THRESHOLD,
  type CCCEState,
  type IntentVector,
} from '@/lib/ccce-engine';

// Engine cache for persistent state across connections
const streamEngines = new Map<string, CCCEEngine>();

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('sessionId') || 'default';
  const initialLambda = parseFloat(request.nextUrl.searchParams.get('lambda') || '0.5');
  const initialPhi = parseFloat(request.nextUrl.searchParams.get('phi') || '4.0');
  const initialGamma = parseFloat(request.nextUrl.searchParams.get('gamma') || '0.15');
  const initialOmega = parseFloat(request.nextUrl.searchParams.get('omega') || '0.3');

  // Get or create engine for this session
  let engine = streamEngines.get(sessionId);
  if (!engine) {
    engine = createCCCEEngine(initialLambda, initialPhi, initialGamma, initialOmega);
    streamEngines.set(sessionId, engine);
  }

  // Create readable stream for SSE
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      let isActive = true;

      // Intent vector for evolution
      const intent: IntentVector = {
        direction: [0.1, 0.08, -0.15, 0.03, 0.02, 0, 0.05],
        magnitude: 0.8,
        clarity: 0.75,
        alignment: 0.6,
      };

      // Normalize direction
      const mag = Math.sqrt(intent.direction.reduce((s, d) => s + d * d, 0));
      intent.direction = intent.direction.map(d => d / mag);

      // Send initial state
      const sendState = () => {
        if (!isActive) return;

        const state = engine!.getState();
        const attractorField = computeAttractorField(
          engine!,
          0.5 + state.lambda * 0.3,  // resonance scales with coherence
          0.3 + state.phi / PHI_THRESHOLD * 0.4,  // social proof scales with consciousness
          0.2 + state.xi * 0.001,  // financial scales with efficiency
          state.gamma * 0.5,  // noise from decoherence
          0.1 + state.omega * 0.2  // nonlocal from emergence depth
        );

        const data = {
          timestamp: Date.now(),
          tau: engine!.getTau(),
          state: {
            lambda: state.lambda,
            phi: state.phi,
            gamma: state.gamma,
            xi: state.xi,
            emergence: state.emergence,
            omega: state.omega,
          },
          diagnostics: {
            isCoherent: engine!.isCoherent(),
            isConscious: engine!.isConscious(),
            isAboveEmergence: engine!.isAboveEmergenceThreshold(),
          },
          attractorField,
        };

        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      };

      // Send initial state immediately
      sendState();

      // Evolve and broadcast every 100ms
      const interval = setInterval(() => {
        if (!isActive) {
          clearInterval(interval);
          return;
        }

        // Evolve the engine state
        engine!.evolve(intent);

        // Add some randomness to intent for natural evolution
        intent.direction = intent.direction.map((d, i) => {
          const noise = (Math.random() - 0.5) * 0.02;
          return d + noise;
        });

        // Re-normalize
        const newMag = Math.sqrt(intent.direction.reduce((s, d) => s + d * d, 0));
        intent.direction = intent.direction.map(d => d / newMag);

        // Slowly increase clarity and alignment
        intent.clarity = Math.min(1, intent.clarity + 0.001);
        intent.alignment = Math.min(1, intent.alignment + 0.0005);

        // Broadcast updated state
        sendState();
      }, 100);

      // Heartbeat every 30 seconds
      const heartbeat = setInterval(() => {
        if (!isActive) {
          clearInterval(heartbeat);
          return;
        }
        controller.enqueue(encoder.encode(': heartbeat\n\n'));
      }, 30000);

      // Cleanup on close
      request.signal.addEventListener('abort', () => {
        isActive = false;
        clearInterval(interval);
        clearInterval(heartbeat);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
