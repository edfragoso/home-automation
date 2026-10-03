import { useCallback, useEffect, useState } from "react";

import type { Relay, RelayState } from "../types/relay";
import { relayService } from "../services/devices/relayService";

export function useRelays() {
  const [relays, setRelays] = useState<Relay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRelays = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await relayService.getAll();

      setRelays(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro ao carregar os relés."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const setState = useCallback(
    async (id: string, state: RelayState) => {
      try {
        setError(null);

        console.log(
          `[RELAY] Comando enviado: ${id} → ${state}`
        );

        const updatedRelay = await relayService.setState(
          id,
          state
        );

        console.log(
          `[RELAY] Estado confirmado: ${updatedRelay.id} → ${updatedRelay.state}`
        );

        setRelays((currentRelays) =>
          currentRelays.map((relay) =>
            relay.id === updatedRelay.id
              ? updatedRelay
              : relay
          )
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erro ao alterar o estado do relé."
        );
      }
    },
    []
  );

  useEffect(() => {
    loadRelays();
  }, [loadRelays]);

  return {
    relays,
    loading,
    error,
    setState,
    reload: loadRelays,
  };
}