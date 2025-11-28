'use client';

import { useEffect, useState } from 'react';
import { getRecentEvents } from '@/app/actions';
import { Activity, ChevronRight, ChevronLeft } from 'lucide-react';

export default function EventLog() {
    const [events, setEvents] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const interval = setInterval(async () => {
            const recent = await getRecentEvents();
            setEvents(recent);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`absolute top-4 right-4 z-[1000] flex items-start transition-all duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-[calc(100%-40px)]'}`}>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-slate-900/90 backdrop-blur border border-slate-700 p-2 rounded-l-lg text-slate-400 hover:text-white shadow-xl"
            >
                {isOpen ? <ChevronRight size={20} /> : <Activity size={20} className="text-green-400 animate-pulse" />}
            </button>

            {/* Panel */}
            <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-bl-xl shadow-xl w-80 h-[calc(100vh-200px)] flex flex-col">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2">
                    <Activity className="text-green-400" size={20} />
                    <h3 className="font-bold text-white">Live Telemetry</h3>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                    {events.map((event) => (
                        <div key={event.id} className="text-xs bg-slate-800/50 p-2 rounded border-l-2 border-blue-500">
                            <div className="flex justify-between text-slate-400 mb-1">
                                <span className="font-mono font-bold text-blue-300">Vehicle {event.vehicleId}</span>
                                <span className="opacity-70">{new Date(event.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-300">Speed Update</span>
                                <span className="text-white font-mono bg-slate-700/50 px-1.5 py-0.5 rounded">{event.speed} km/h</span>
                            </div>
                        </div>
                    ))}
                    {events.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-32 text-slate-500 gap-2">
                            <Activity size={24} className="opacity-20" />
                            <p className="text-xs">Waiting for telemetry...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
