'use client';

import { Settings as SettingsIcon, Play, Pause } from 'lucide-react';
import { useState } from 'react';

export default function Settings({ simulationActive, setSimulationActive, showRoutes, setShowRoutes }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="absolute top-4 left-4 z-[1000]">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-slate-900/90 backdrop-blur border border-slate-700 p-2 rounded-lg text-white hover:bg-slate-800 transition-colors"
            >
                <SettingsIcon size={24} />
            </button>

            {isOpen && (
                <div className="absolute top-12 left-0 w-64 bg-slate-900/95 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl">
                    <h3 className="font-bold text-white mb-4">Settings</h3>

                    <div className="space-y-4">
                        {/* Simulation Control */}
                        <div>
                            <label className="text-xs text-slate-400 block mb-2">Simulation</label>
                            <button
                                onClick={() => setSimulationActive(!simulationActive)}
                                className={`w-full flex items-center justify-center gap-2 py-2 rounded font-bold transition-colors ${simulationActive
                                        ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                    }`}
                            >
                                {simulationActive ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start</>}
                            </button>
                        </div>

                        {/* Map Layers */}
                        <div>
                            <label className="text-xs text-slate-400 block mb-2">Map Layers</label>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-300">Show Routes</span>
                                <input
                                    type="checkbox"
                                    checked={showRoutes}
                                    onChange={(e) => setShowRoutes(e.target.checked)}
                                    className="accent-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
