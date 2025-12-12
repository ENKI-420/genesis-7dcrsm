/**
 * ============================================================================
 *                    useCCCEStream - Real-time CCCE Metrics Hook
 * ============================================================================
 *
 * React hook for consuming CCCE metrics via Server-Sent Events
 *
 * Usage:
 *   const { state, diagnostics, attractorField, isConnected, error } = useCCCEStream({
 *     sessionId: 'my-session',
 *     initialState: { lambda: 0.5, phi: 4.0, gamma: 0.15, omega: 0.3 }
 *   });
 *
 * ============================================================================
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export interface CCCEState {
  lambda: number;
  phi: number;
  gamma: number;
  xi: number;
  emergence: number;
  omega: number;
}

export interface CCCEDiagnostics {
  isCoherent: boolean;
  isConscious: boolean;
  isAboveEmergence: boolean;
}

export interface CCCEStreamData {
  timestamp: number;
  tau: number;
  state: CCCEState;
  diagnostics: CCCEDiagnostics;
  attractorField: number;
}

export interface UseCCCEStreamOptions {
  sessionId?: string;
  initialState?: Partial<CCCEState>;
  autoConnect?: boolean;
}

export interface UseCCCEStreamReturn {
  state: CCCEState | null;
  diagnostics: CCCEDiagnostics | null;
  attractorField: number | null;
  tau: number;
  isConnected: boolean;
  error: Error | null;
  connect: () => void;
  disconnect: () => void;
  history: CCCEStreamData[];
}

const DEFAULT_STATE: CCCEState = {
  lambda: 0.5,
  phi: 4.0,
  gamma: 0.15,
  xi: 0,
  emergence: 0,
  omega: 0.3,
};

export function useCCCEStream(options: UseCCCEStreamOptions = {}): UseCCCEStreamReturn {
  const {
    sessionId = 'default',
    initialState = {},
    autoConnect = true,
  } = options;

  const [state, setState] = useState<CCCEState | null>(null);
  const [diagnostics, setDiagnostics] = useState<CCCEDiagnostics | null>(null);
  const [attractorField, setAttractorField] = useState<number | null>(null);
  const [tau, setTau] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [history, setHistory] = useState<CCCEStreamData[]>([]);

  const eventSourceRef = useRef<EventSource | null>(null);
  const historyMaxLength = 100;

  const connect = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const params = new URLSearchParams({
      sessionId,
      lambda: String(initialState.lambda ?? DEFAULT_STATE.lambda),
      phi: String(initialState.phi ?? DEFAULT_STATE.phi),
      gamma: String(initialState.gamma ?? DEFAULT_STATE.gamma),
      omega: String(initialState.omega ?? DEFAULT_STATE.omega),
    });

    const url = `/api/ccce/stream?${params.toString()}`;
    const es = new EventSource(url);

    es.onopen = () => {
      setIsConnected(true);
      setError(null);
    };

    es.onmessage = (event) => {
      try {
        const data: CCCEStreamData = JSON.parse(event.data);
        setState(data.state);
        setDiagnostics(data.diagnostics);
        setAttractorField(data.attractorField);
        setTau(data.tau);

        setHistory((prev) => {
          const updated = [...prev, data];
          if (updated.length > historyMaxLength) {
            return updated.slice(-historyMaxLength);
          }
          return updated;
        });
      } catch (e) {
        console.error('[useCCCEStream] Parse error:', e);
      }
    };

    es.onerror = (e) => {
      console.error('[useCCCEStream] Connection error:', e);
      setError(new Error('SSE connection failed'));
      setIsConnected(false);

      // Attempt reconnection after 3 seconds
      setTimeout(() => {
        if (eventSourceRef.current === es) {
          connect();
        }
      }, 3000);
    };

    eventSourceRef.current = es;
  }, [sessionId, initialState]);

  const disconnect = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    setIsConnected(false);
  }, []);

  useEffect(() => {
    if (autoConnect) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [autoConnect, connect, disconnect]);

  return {
    state,
    diagnostics,
    attractorField,
    tau,
    isConnected,
    error,
    connect,
    disconnect,
    history,
  };
}

/**
 * Utility hook for one-off CCCE computations (non-streaming)
 */
export function useCCCECompute() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const compute = useCallback(async (
    operation: 'compute' | 'evolve' | 'heal' | 'refine' | 'session' | 'attractor',
    params: Record<string, unknown> = {}
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ccce', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ operation, ...params }),
      });

      if (!response.ok) {
        throw new Error(`CCCE API error: ${response.status}`);
      }

      const data = await response.json();
      setIsLoading(false);
      return data;
    } catch (e) {
      const err = e instanceof Error ? e : new Error('Unknown error');
      setError(err);
      setIsLoading(false);
      throw err;
    }
  }, []);

  return { compute, isLoading, error };
}
