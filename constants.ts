
import { Device, DeviceStatus, DeviceType, Alert, AlertType, LocationData } from './types';

export const DEVICES: Device[] = [
  { id: 'ESP32_001', name: 'Excavator #1', type: DeviceType.EXCAVATOR, status: DeviceStatus.ACTIVE, batteryLevel: 78, gpsSignal: 12, lastSeen: '2025-10-19T14:23:45Z' },
  { id: 'ESP32_002', name: 'Truck #5', type: DeviceType.TRUCK, status: DeviceStatus.ACTIVE, batteryLevel: 92, gpsSignal: 10, lastSeen: '2025-10-19T14:23:48Z' },
  { id: 'ESP32_003', name: 'Van #2', type: DeviceType.VAN, status: DeviceStatus.IDLE, batteryLevel: 65, gpsSignal: 8, lastSeen: '2025-10-19T14:20:10Z' },
  { id: 'ESP32_004', name: 'Generator #3', type: DeviceType.GENERATOR, status: DeviceStatus.OFFLINE, batteryLevel: 15, gpsSignal: 0, lastSeen: '2025-10-19T10:05:00Z' },
  { id: 'ESP32_005', name: 'Excavator #2', type: DeviceType.EXCAVATOR, status: DeviceStatus.IDLE, batteryLevel: 88, gpsSignal: 11, lastSeen: '2025-10-19T14:22:30Z' },
  { id: 'ESP32_006', name: 'Truck #8', type: DeviceType.TRUCK, status: DeviceStatus.ACTIVE, batteryLevel: 55, gpsSignal: 9, lastSeen: '2025-10-19T14:23:50Z' },
];

export const INITIAL_LOCATIONS: { [key: string]: LocationData } = {
  'ESP32_001': { latitude: 34.0522, longitude: -118.2437, speed: 15, heading: 45 },
  'ESP32_002': { latitude: 34.055, longitude: -118.25, speed: 45, heading: 120 },
  'ESP32_003': { latitude: 34.048, longitude: -118.24, speed: 0, heading: 0 },
  'ESP32_004': { latitude: 34.06, longitude: -118.26, speed: 0, heading: 0 },
  'ESP32_005': { latitude: 34.05, longitude: -118.23, speed: 0, heading: 0 },
  'ESP32_006': { latitude: 34.065, longitude: -118.245, speed: 30, heading: 270 },
};

export const ALERTS: Alert[] = [
    { id: 'alert_1', deviceId: 'ESP32_004', deviceName: 'Generator #3', type: AlertType.LOW_BATTERY, timestamp: '2 minutes ago', message: 'Battery at 15%' },
    { id: 'alert_2', deviceId: 'ESP32_002', deviceName: 'Truck #5', type: AlertType.GEO_FENCE, timestamp: '5 minutes ago', message: 'Exited "Construction Site A"' },
    { id: 'alert_3', deviceId: 'ESP32_001', deviceName: 'Excavator #1', type: AlertType.MAINTENANCE, timestamp: '1 hour ago', message: '100 operating hours reached' },
    { id: 'alert_4', deviceId: 'ESP32_003', deviceName: 'Van #2', type: AlertType.OFFLINE, timestamp: '3 hours ago', message: 'Device has been offline for 3 hours' },
];

// For Analytics charts
export const MOCK_ANALYTICS_DATA = {
    distance: [
        { name: 'Excavator #1', distance: 30 },
        { name: 'Truck #5', distance: 120 },
        { name: 'Van #2', distance: 45 },
        { name: 'Excavator #2', distance: 15 },
        { name: 'Truck #8', distance: 95 },
    ],
    battery: [
        { name: 'Mon', 'Excavator #1': 95, 'Truck #5': 100 },
        { name: 'Tue', 'Excavator #1': 82, 'Truck #5': 98 },
        { name: 'Wed', 'Excavator #1': 75, 'Truck #5': 90 },
        { name: 'Thu', 'Excavator #1': 80, 'Truck #5': 85 },
        { name: 'Fri', 'Excavator #1': 78, 'Truck #5': 92 },
    ]
};
