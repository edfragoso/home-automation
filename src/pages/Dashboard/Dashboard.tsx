import { useCallback, useEffect, useState } from "react";
import { DeviceCard } from "../../components/DeviceCard/DeviceCard";

import {
  Container,
  Header,
  Title,
  Subtitle,
  DeviceGrid,
} from "./styles";

type Relay = {
  id: string | number;
  name: string;
  state: "on" | "off";
};

function useRelays() {
  const [relays, setRelays] = useState<Relay[]>([
    { id: "1", name: "Luz da Sala", state: "off" },
    { id: "2", name: "Luz da Cozinha", state: "off" },
    { id: "3", name: "Luz do Quarto", state: "off" },
    { id: "4", name: "Luz da Garagem", state: "off" },
    { id: "5", name: "Luz do Corredor", state: "off" }, 
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    const timeout = window.setTimeout(() => {
      setError(null);
      setLoading(false);
    }, 200);

    return () => window.clearTimeout(timeout);
  }, []);

  const setState = useCallback((id: string, state: "on" | "off") => {
    setRelays((currentRelays) =>
      currentRelays.map((relay) =>
        String(relay.id) === id ? { ...relay, state } : relay
      )
    );
  }, []);

  return {
    relays,
    loading,
    error,
    setState,
  };
}

export function Dashboard() {
  const {
    relays,
    loading,
    error,
    setState,
  } = useRelays();

  function handleStateChange(
    id: string,
    state: boolean
  ) {
    setState(id, state ? "on" : "off");
  }

  return (
    <Container>
      <Header>
        <Title>Minha Casa</Title>

        <Subtitle>
          Controle dos dispositivos da residência
        </Subtitle>
      </Header>

      {loading && (
        <p>Carregando dispositivos...</p>
      )}

      {error && (
        <p>{error}</p>
      )}

      <DeviceGrid>
        {relays.map((relay: { id: any; name: string; state: string; }) => {
          const relayId = String(relay.id);

          return (
            <DeviceCard
              key={relayId}
              id={relayId}
              name={relay.name}
              icon="💡"
              state={relay.state === "on"}
              online={true}
              loading={loading}
              onStateChange={handleStateChange}
            />
          );
        })}
      </DeviceGrid>
    </Container>
  );
}