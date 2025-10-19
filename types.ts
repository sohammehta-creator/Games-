
export enum DeviceStatus {
  ACTIVE = 'Active',
  IDLE = 'Idle',
  OFFLINE = 'Offline',
}

export enum DeviceType {
  TRUCK = 'Truck',
  EXCAVATOR = 'Excavator',
  VAN = 'Van',
  GENERATOR = 'Generator'
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  batteryLevel: number;
  gpsSignal: number;
  lastSeen: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
}

export enum AlertType {
    GEO_FENCE = 'Geo-fence Breach',
    LOW_BATTERY = 'Low Battery',
    MAINTENANCE = 'Maintenance Due',
    OFFLINE = 'Device Offline'
}

export interface Alert {
    id: string;
    deviceId: string;
    deviceName: string;
    type: AlertType;
    timestamp: string;
    message: string;
}
