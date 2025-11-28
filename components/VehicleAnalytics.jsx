'use client';

import { Truck, Gauge, MapPin } from 'lucide-react';

export default function VehicleAnalytics({ selectedVehicle }) {
    if (!selectedVehicle) return null;

    return (
        <div className="absolute bottom-4 right-4 z-[1000] bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl w-80">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2">
                <Truck className="text-blue-400" size={24} />
                <div>
                    <h3 className="font-bold text-white text-lg">Vehicle {selectedVehicle.id}</h3>
                    <span className="text-xs text-green-400 uppercase font-bold tracking-wider">{selectedVehicle.status}</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Gauge size={16} />
                        <span className="text-xs">Speed</span>
                    </div>
                    <p className="text-xl font-bold text-white">65.4 <span className="text-sm text-slate-500">km/h</span></p>
                </div>

                <div className="bg-slate-800/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <MapPin size={16} />
                        <span className="text-xs">Coordinates</span>
                    </div>
                    <p className="text-xs font-mono text-white mt-1">
                        {selectedVehicle.lat.toFixed(4)}, {selectedVehicle.long.toFixed(4)}
                    </p>
                </div>
            </div>

            <div className="mt-4">
                <p className="text-xs text-slate-500 mb-2">Efficiency Score</p>
                <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-green-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
            </div>
        </div>
    );
}
