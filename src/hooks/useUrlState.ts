import { useState, useEffect, useCallback } from 'react';
import type { FiascoSetup } from '../types';

const DEFAULT_STATE: FiascoSetup = {
  playset: '',
  players: [],
  relationships: [],
};

function encodeState(state: FiascoSetup): string {
  try {
    return btoa(JSON.stringify(state));
  } catch {
    return '';
  }
}

function decodeState(hash: string): FiascoSetup | null {
  try {
    const decoded = atob(hash);
    return JSON.parse(decoded) as FiascoSetup;
  } catch {
    return null;
  }
}

export function useUrlState() {
  const [state, setState] = useState<FiascoSetup>(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const decoded = decodeState(hash);
      if (decoded) return decoded;
    }
    return DEFAULT_STATE;
  });

  // Sync state to URL
  useEffect(() => {
    if (state.players.length > 0 || state.playset) {
      const encoded = encodeState(state);
      window.history.replaceState(null, '', `#${encoded}`);
    }
  }, [state]);

  // Listen for hash changes (back/forward)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const decoded = decodeState(hash);
        if (decoded) setState(decoded);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const copyShareLink = useCallback(async () => {
    const url = window.location.href;
    await navigator.clipboard.writeText(url);
    return url;
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  return { state, setState, copyShareLink, reset };
}
