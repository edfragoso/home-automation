import type { Relay } from "../../types/relay";

let relays: Relay[] = [
  {
    id: "relay-001",
    deviceId: "device-001",
    name: "Luz da Sala",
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
    state: "on" | "off"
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
