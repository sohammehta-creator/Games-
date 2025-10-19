
import React from 'react';
import { LocationData, Device, DeviceType, DeviceStatus } from '../types';
import { TruckIcon, ExcavatorIcon, VanIcon, GeneratorIcon } from './Icons';

interface MapViewProps {
  locations: { [key: string]: LocationData };
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (id: string) => void;
}

// Map boundary for mock data (Los Angeles area)
const MAP_BOUNDS = {
  minLat: 34.045,
  maxLat: 34.07,
  minLng: -118.265,
  maxLng: -118.225,
};

const getRelativePosition = (lat: number, lng: number) => {
  const top = ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * 100;
  const left = ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * 100;
  return { top: `${top}%`, left: `${left}%` };
};

const DeviceMarker: React.FC<{ device: Device; location: LocationData; isSelected: boolean; onClick: () => void }> = ({ device, location, isSelected, onClick }) => {
    const { top, left } = getRelativePosition(location.latitude, location.longitude);
    
    const getIcon = () => {
        const props = { className: "h-5 w-5 text-white" };
        switch (device.type) {
            case DeviceType.TRUCK: return <TruckIcon {...props} />;
            case DeviceType.EXCAVATOR: return <ExcavatorIcon {...props} />;
            case DeviceType.VAN: return <VanIcon {...props} />;
            case DeviceType.GENERATOR: return <GeneratorIcon {...props} />;
        }
    };

    const getBgColor = () => {
         switch (device.status) {
            case DeviceStatus.ACTIVE: return 'bg-green-500';
            case DeviceStatus.IDLE: return 'bg-yellow-500';
            case DeviceStatus.OFFLINE: return 'bg-red-500';
        }
    }

    return (
        <div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ top, left, transition: 'top 0.5s ease-out, left 0.5s ease-out' }}
            onClick={onClick}
        >
            <div className={`w-8 h-8 rounded-full ${getBgColor()} flex items-center justify-center ring-4 ${isSelected ? 'ring-indigo-400' : 'ring-white/50 dark:ring-black/50'} shadow-lg`}>
                {getIcon()}
            </div>
             {isSelected && (
                <div className="absolute bottom-full mb-2 w-max p-2 text-xs bg-gray-800 text-white rounded-md transform -translate-x-1/2 left-1/2 shadow-xl z-10">
                    <p className="font-bold">{device.name}</p>
                    <p>{location.speed} km/h</p>
                </div>
            )}
        </div>
    );
};

const MapView: React.FC<MapViewProps> = ({ locations, devices, selectedDeviceId, onSelectDevice }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md h-96 lg:h-[500px] overflow-hidden relative">
      <img
        src="https://picsum.photos/seed/map123/1600/900"
        alt="Map background"
        className="w-full h-full object-cover filter grayscale"
      />
      <div className="absolute inset-0 bg-black/20"></div>
      
      {devices.map((device) => {
        const location = locations[device.id];
        if (!location) return null;
        return (
          <DeviceMarker
            key={device.id}
            device={device}
            location={location}
            isSelected={selectedDeviceId === device.id}
            onClick={() => onSelectDevice(device.id)}
          />
        );
      })}
    </div>
  );
};

export default MapView;
