import { useState } from "react";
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
  initialState?: boolean;
  online?: boolean;
  onStateChange?: (id: string, state: boolean) => void;
}

export function DeviceCard({
  id,
  name,
  icon,
  initialState = false,
  online = true,
  onStateChange,
}: DeviceCardProps) {
  const [state, setState] = useState(initialState);

  function handleToggle() {
    const newState = !state;

    setState(newState);

    onStateChange?.(id, newState);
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
        disabled={!online}
      >
        {state ? "Desligar" : "Ligar"}
      </ActionButton>
    </Card>
  );
}