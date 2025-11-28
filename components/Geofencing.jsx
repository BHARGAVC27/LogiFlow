'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { checkGeofence } from '@/app/actions';

export default function Geofencing() {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const interval = setInterval(async () => {
            const newAlerts = await checkGeofence();
            setAlerts(newAlerts);
        }, 3000); // Check every 3 seconds

        return () => clearInterval(interval);
    }, []);

    if (alerts.length === 0) return null;

    return (
        <div className="absolute top-20 right-4 z-[1000] w-80 space-y-2 pointer-events-none">
            {alerts.map((alert, idx) => (
                <div key={idx} className="bg-yellow-500/90 backdrop-blur text-slate-900 p-3 rounded-lg shadow-lg flex items-start gap-3 animate-in slide-in-from-right fade-in duration-300 pointer-events-auto">
                    <AlertTriangle className="shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="font-bold text-sm">Geofence Alert</p>
                        <p className="text-xs font-medium opacity-90">{alert.message}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
