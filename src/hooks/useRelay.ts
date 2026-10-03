import { useCallback, useEffect, useState } from "react";

import type { Relay, RelayState } from "../types/relay";
import { relayService } from "../services/devices/relayService";

export function useRelay(id: string) {
  const [relay, setRelay] = useState<Relay | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRelay = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await relayService.getById(id);

      if (!result) {
        throw new Error("Relé não encontrado.");
      }

      setRelay(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro ao carregar o relé."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  const setState = useCallback(
    async (state: RelayState) => {
      try {
        setError(null);

        const updatedRelay = await relayService.setState(
          id,
          state
        );

        setRelay(updatedRelay);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erro ao alterar o estado do relé."
        );
      }
    },
    [id]
  );

  useEffect(() => {
    loadRelay();
  }, [loadRelay]);

  return {
    relay,
    loading,
    error,
    setState,
    reload: loadRelay,
  };
}
