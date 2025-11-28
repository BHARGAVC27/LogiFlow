'use client';

import { useDashboard } from '../DashboardContext';
import { Settings, Play, Pause, Layers } from 'lucide-react';

export default function SettingsPage() {
    const { simulationActive, setSimulationActive, showRoutes, setShowRoutes } = useDashboard();

    return (
        <div className="p-8 h-full">
            <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Settings className="text-blue-400" />
                System Settings
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Simulation Control */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Play size={20} className="text-green-400" />
                        Simulation Engine
                    </h2>
                    <p className="text-slate-400 mb-6">
                        Control the server-side simulation of vehicle movements. This generates random telemetry data for all active vehicles.
                    </p>

                    <button
                        onClick={() => setSimulationActive(!simulationActive)}
                        className={`w-full flex items-center justify-center gap-3 py-4 rounded-lg font-bold text-lg transition-all ${simulationActive
                                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/50'
                                : 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/50'
                            }`}
                    >
                        {simulationActive ? (
                            <><Pause /> Pause Simulation</>
                        ) : (
                            <><Play /> Start Simulation</>
                        )}
                    </button>
                </div>

                {/* Map Configuration */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Layers size={20} className="text-purple-400" />
                        Map Configuration
                    </h2>
                    <p className="text-slate-400 mb-6">
                        Toggle visibility of map layers and overlays.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                            <span className="text-white font-medium">Show Supply Routes</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={showRoutes}
                                    onChange={(e) => setShowRoutes(e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
