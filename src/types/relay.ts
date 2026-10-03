export type RelayState = "on" | "off";

export interface Relay {
  id: string;
  deviceId: string;
  name: string;
  state: RelayState;
}
