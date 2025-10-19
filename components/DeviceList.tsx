
import React from 'react';
import { Device, DeviceStatus, DeviceType } from '../types';
import { TruckIcon, ExcavatorIcon, VanIcon, GeneratorIcon, BatteryIcon, SignalIcon } from './Icons';

interface DeviceListProps {
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (id: string) => void;
}

const DeviceIcon: React.FC<{ type: DeviceType }> = ({ type }) => {
  switch (type) {
    case DeviceType.TRUCK:
      return <TruckIcon className="h-6 w-6 text-indigo-500" />;
    case DeviceType.EXCAVATOR:
      return <ExcavatorIcon className="h-6 w-6 text-amber-500" />;
    case DeviceType.VAN:
        return <VanIcon className="h-6 w-6 text-sky-500" />;
    case DeviceType.GENERATOR:
        return <GeneratorIcon className="h-6 w-6 text-emerald-500" />;
    default:
      return null;
  }
};

const statusColor = (status: DeviceStatus) => {
  switch (status) {
    case DeviceStatus.ACTIVE:
      return 'bg-green-500';
    case DeviceStatus.IDLE:
      return 'bg-yellow-500';
    case DeviceStatus.OFFLINE:
      return 'bg-red-500';
  }
};

const DeviceList: React.FC<DeviceListProps> = ({ devices, selectedDeviceId, onSelectDevice }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md h-full max-h-[calc(100vh-10rem)] flex flex-col">
      <h2 className="text-lg font-semibold p-4 border-b border-gray-200 dark:border-gray-700">Devices</h2>
      <ul className="overflow-y-auto flex-grow">
        {devices.map((device) => (
          <li
            key={device.id}
            onClick={() => onSelectDevice(device.id)}
            className={`p-4 flex items-center space-x-4 cursor-pointer border-l-4 ${
              selectedDeviceId === device.id
                ? 'bg-gray-100 dark:bg-gray-700/50 border-indigo-500'
                : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/30'
            }`}
          >
            <DeviceIcon type={device.type} />
            <div className="flex-grow">
              <p className="font-semibold text-gray-800 dark:text-gray-100">{device.name}</p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-1">
                <span className={`h-2 w-2 rounded-full ${statusColor(device.status)}`}></span>
                <span>{device.status}</span>
              </div>
            </div>
            <div className="flex flex-col items-end text-sm text-gray-500 dark:text-gray-400 space-y-1">
                <div className="flex items-center space-x-1">
                    <BatteryIcon className="h-4 w-4" />
                    <span>{Math.round(device.batteryLevel)}%</span>
                </div>
                <div className="flex items-center space-x-1">
                    <SignalIcon className="h-4 w-4" />
                    <span>{device.gpsSignal} sats</span>
                </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DeviceList;
