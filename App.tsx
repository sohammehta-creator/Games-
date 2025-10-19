
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import DeviceList from './components/DeviceList';
import MapView from './components/MapView';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AlertsPanel from './components/AlertsPanel';
import { Device, LocationData, DeviceStatus, Alert } from './types';
import { DEVICES, INITIAL_LOCATIONS, ALERTS } from './constants';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [devices, setDevices] = useState<Device[]>(DEVICES);
  const [locations, setLocations] = useState<{ [key: string]: LocationData }>(INITIAL_LOCATIONS);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(DEVICES[0].id);
  const [alerts] = useState<Alert[]>(ALERTS);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const updateDeviceData = useCallback(() => {
    setLocations(prevLocations => {
        const newLocations = { ...prevLocations };
        devices.forEach(device => {
            if (device.status === DeviceStatus.ACTIVE) {
                const newLat = newLocations[device.id].latitude + (Math.random() - 0.5) * 0.0005;
                const newLng = newLocations[device.id].longitude + (Math.random() - 0.5) * 0.0005;
                newLocations[device.id] = { ...newLocations[device.id], latitude: newLat, longitude: newLng };
            }
        });
        return newLocations;
    });
     setDevices(prevDevices => 
        prevDevices.map(d => 
            d.status === DeviceStatus.ACTIVE && d.batteryLevel > 1 
            ? {...d, batteryLevel: d.batteryLevel - 0.1} 
            : d
        )
    );
  }, [devices]);

  useEffect(() => {
    const interval = setInterval(updateDeviceData, 3000);
    return () => clearInterval(interval);
  }, [updateDeviceData]);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen font-sans">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <main className="p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-3">
          <DeviceList devices={devices} selectedDeviceId={selectedDeviceId} onSelectDevice={setSelectedDeviceId} />
        </div>
        <div className="lg:col-span-9 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          <div className="lg:col-span-3">
            <MapView locations={locations} devices={devices} selectedDeviceId={selectedDeviceId} onSelectDevice={setSelectedDeviceId}/>
          </div>
          <div className="lg:col-span-2">
            <AnalyticsDashboard devices={devices} />
          </div>
          <div className="lg:col-span-1">
            <AlertsPanel alerts={alerts} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
