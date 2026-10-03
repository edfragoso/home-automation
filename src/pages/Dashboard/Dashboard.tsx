import { DeviceCard } from "../../components/DeviceCard/DeviceCard";
import { useRelay } from "../../hooks/useRelay";

import {
  Container,
  Header,
  Title,
  Subtitle,
  DeviceGrid,
} from "./styles";

export function Dashboard() {
  const sala = useRelay("relay-001");
  const cozinha = useRelay("relay-002");
  const quarto = useRelay("relay-003");

  async function handleStateChange(
    relayHook: typeof sala,
    id: string,
    state: boolean
  ) {
    await relayHook.setState(state ? "on" : "off");
  }

  return (
    <Container>
      <Header>
        <Title>Minha Casa</Title>

        <Subtitle>
          Controle dos dispositivos da residência
        </Subtitle>
      </Header>

      <DeviceGrid>
        {sala.relay && (
          <DeviceCard
            id={sala.relay.id}
            name={sala.relay.name}
            icon="💡"
            state={sala.relay.state === "on"}
            online={true}
            loading={sala.loading}
            onStateChange={(id, state) =>
              handleStateChange(sala, id, state)
            }
          />
        )}

        {cozinha.relay && (
          <DeviceCard
            id={cozinha.relay.id}
            name={cozinha.relay.name}
            icon="💡"
            state={cozinha.relay.state === "on"}
            online={true}
            loading={cozinha.loading}
            onStateChange={(id, state) =>
              handleStateChange(cozinha, id, state)
            }
          />
        )}

        {quarto.relay && (
          <DeviceCard
            id={quarto.relay.id}
            name={quarto.relay.name}
            icon="💡"
            state={quarto.relay.state === "on"}
            online={true}
            loading={quarto.loading}
            onStateChange={(id, state) =>
              handleStateChange(quarto, id, state)
            }
          />
        )}
      </DeviceGrid>
    </Container>
  );
}
