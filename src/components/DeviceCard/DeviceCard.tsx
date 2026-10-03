import {
  Card,
  Header,
  DeviceInfo,
  DeviceIcon,
  DeviceName,
  OnlineStatus,
  StatusDot,
  State,
  ActionButton,
} from "./styles";

interface DeviceCardProps {
  id: string;
  name: string;
  icon: string;
  state: boolean;
  online: boolean;
  loading?: boolean;
  onStateChange?: (id: string, state: boolean) => void;
}

export function DeviceCard({
  id,
  name,
  icon,
  state,
  online,
  loading = false,
  onStateChange,
}: DeviceCardProps) {
  function handleToggle() {
    onStateChange?.(id, !state);
  }

  return (
    <Card $isOn={state}>
      <Header>
        <DeviceInfo>
          <DeviceIcon>{icon}</DeviceIcon>

          <div>
            <DeviceName>{name}</DeviceName>

            <OnlineStatus>
              <StatusDot $online={online} />

              {online ? "Online" : "Offline"}
            </OnlineStatus>
          </div>
        </DeviceInfo>
      </Header>

      <State $isOn={state}>
        {state ? "Ligado" : "Desligado"}
      </State>

      <ActionButton
        $isOn={state}
        onClick={handleToggle}
        disabled={!online || loading}
      >
        {loading
          ? "Aguarde..."
          : state
            ? "Desligar"
            : "Ligar"}
      </ActionButton>
    </Card>
  );
}