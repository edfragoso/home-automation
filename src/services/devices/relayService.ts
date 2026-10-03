import { type Relay, type RelayState } from "../../types/relay";

const relays: Relay[] = [
  {
    id: "relay-001",
    deviceId: "device-001",
    name: "Luz da Sala",
    state: "off",
  },
  {
    id: "relay-002",
    deviceId: "device-002",
    name: "Luz da Cozinha",
    state: "off",
  },
  {
    id: "relay-003",
    deviceId: "device-003",
    name: "Luz do Quarto",
    state: "off",
  },
  {
    id: "relay-004",
    deviceId: "device-004",
    name: "Luz da Garagem",
    state: "off",
  },
  {
    id: "relay-005",
    deviceId: "device-005",
    name: "Luz do Corredor",
    state: "off",
  },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const relayService = {
  async getAll(): Promise<Relay[]> {
    await delay(300);

    return [...relays];
  },

  async getById(id: string): Promise<Relay | undefined> {
    await delay(200);

    return relays.find((relay) => relay.id === id);
  },

  async setState(
    id: string,
    state: RelayState
  ): Promise<Relay> {
    await delay(300);

    const relay = relays.find((relay) => relay.id === id);

    if (!relay) {
      throw new Error(`Relé ${id} não encontrado.`);
    }

    relay.state = state;

    return { ...relay };
  },
};