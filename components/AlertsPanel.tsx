
import React from 'react';
import { Alert, AlertType } from '../types';
import { BellIcon, ExclamationTriangleIcon, BatteryIcon as LowBatteryIcon, WrenchIcon, WifiSlashIcon } from './Icons';

interface AlertsPanelProps {
  alerts: Alert[];
}

const AlertIcon: React.FC<{ type: AlertType }> = ({ type }) => {
    const props = { className: "h-5 w-5" };
    switch(type) {
        case AlertType.GEO_FENCE:
            return <ExclamationTriangleIcon {...props} />;
        case AlertType.LOW_BATTERY:
            return <LowBatteryIcon {...props} />;
        case AlertType.MAINTENANCE:
            return <WrenchIcon {...props} />;
        case AlertType.OFFLINE:
            return <WifiSlashIcon {...props} />;
    }
}

const alertColor = (type: AlertType) => {
    switch(type) {
        case AlertType.GEO_FENCE: return 'text-red-500';
        case AlertType.LOW_BATTERY: return 'text-yellow-500';
        case AlertType.MAINTENANCE: return 'text-blue-500';
        case AlertType.OFFLINE: return 'text-gray-500';
    }
}


const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md h-full flex flex-col max-h-[450px]">
      <h2 className="text-lg font-semibold p-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
        <BellIcon className="h-5 w-5 mr-2" />
        Alerts
      </h2>
      <ul className="overflow-y-auto flex-grow divide-y divide-gray-200 dark:divide-gray-700">
        {alerts.map((alert) => (
          <li key={alert.id} className="p-3 flex space-x-3 hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <div className={`mt-1 ${alertColor(alert.type)}`}>
                <AlertIcon type={alert.type} />
            </div>
            <div>
              <p className="text-sm font-semibold">{alert.type}</p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                <span className="font-medium">{alert.deviceName}:</span> {alert.message}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{alert.timestamp}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AlertsPanel;
