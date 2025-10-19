
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Device, DeviceStatus } from '../types';
import { MOCK_ANALYTICS_DATA } from '../constants';
import { ChartBarIcon, ChartPieIcon, ArrowTrendingUpIcon } from './Icons';

interface AnalyticsDashboardProps {
  devices: Device[];
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ devices }) => {
    const statusCounts = devices.reduce((acc, device) => {
        acc[device.status] = (acc[device.status] || 0) + 1;
        return acc;
    }, {} as { [key in DeviceStatus]: number });

    const pieData = [
        { name: 'Active', value: statusCounts.Active || 0 },
        { name: 'Idle', value: statusCounts.Idle || 0 },
        { name: 'Offline', value: statusCounts.Offline || 0 },
    ];
    
    const COLORS = {
        'Active': '#22c55e',
        'Idle': '#f59e0b',
        'Offline': '#ef4444'
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 h-full">
            <h2 className="text-lg font-semibold mb-4">Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-semibold text-sm mb-2 flex items-center"><ChartPieIcon className="h-5 w-5 mr-2 text-indigo-400" />Device Status</h3>
                    <ResponsiveContainer width="100%" height={150}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" labelLine={false} outerRadius={60} fill="#8884d8" dataKey="value">
                                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend iconSize={10} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                     <h3 className="font-semibold text-sm mb-2 flex items-center"><ChartBarIcon className="h-5 w-5 mr-2 text-indigo-400" />Distance Traveled (km)</h3>
                     <ResponsiveContainer width="100%" height={150}>
                        <BarChart data={MOCK_ANALYTICS_DATA.distance} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip wrapperClassName="text-xs !bg-gray-800 !border-gray-700" contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                            <Bar dataKey="distance" fill="#6366f1" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="md:col-span-2 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-semibold text-sm mb-2 flex items-center"><ArrowTrendingUpIcon className="h-5 w-5 mr-2 text-indigo-400" />Battery Performance (%) - Last 5 Days</h3>
                     <ResponsiveContainer width="100%" height={150}>
                        <LineChart data={MOCK_ANALYTICS_DATA.battery} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip wrapperClassName="text-xs !bg-gray-800 !border-gray-700" contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                            <Legend iconSize={10} />
                            <Line type="monotone" dataKey="Excavator #1" stroke="#f59e0b" strokeWidth={2} />
                            <Line type="monotone" dataKey="Truck #5" stroke="#6366f1" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    );
};

export default AnalyticsDashboard;
