export type DeviceType =
  | "relay"
  | "sensor"
  | "gate"
  | "air_conditioner";

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  online: boolean;
}