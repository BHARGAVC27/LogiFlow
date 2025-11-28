'use client';

import { Play, Pause, Layers, ShieldCheck, AlertTriangle, Route } from 'lucide-react';
import { useState } from 'react';

export default function ControlBar({
    simulationActive,
    setSimulationActive,
    showRoutes,
    setShowRoutes,
    showResilience,
    setShowResilience,
    showGeofencing,
    setShowGeofencing,
    onOptimizerClick
}) {
    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 p-2 rounded-2xl shadow-2xl transition-all hover:bg-slate-900/90">

            {/* Simulation Toggle */}
            <button
                onClick={() => setSimulationActive(!simulationActive)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${simulationActive
                        ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    }`}
                title={simulationActive ? "Pause Simulation" : "Start Simulation"}
            >
                {simulationActive ? <Pause size={18} /> : <Play size={18} />}
                <span className="text-sm hidden sm:inline">{simulationActive ? 'Pause' : 'Simulate'}</span>
            </button>

            <div className="w-px h-6 bg-slate-700/50 mx-1" />

            {/* Route Visibility */}
            <button
                onClick={() => setShowRoutes(!showRoutes)}
                className={`p-2 rounded-xl transition-all ${showRoutes ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                title="Toggle Routes"
            >
                <Layers size={20} />
            </button>

            {/* Network Resilience */}
            <button
                onClick={() => setShowResilience(!showResilience)}
                className={`p-2 rounded-xl transition-all ${showResilience ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                title="Network Resilience"
            >
                <ShieldCheck size={20} />
            </button>

            {/* Geofencing */}
            <button
                onClick={() => setShowGeofencing(!showGeofencing)}
                className={`p-2 rounded-xl transition-all ${showGeofencing ? 'bg-yellow-500/20 text-yellow-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                title="Geofencing Alerts"
            >
                <AlertTriangle size={20} />
            </button>

            <div className="w-px h-6 bg-slate-700/50 mx-1" />

            {/* Route Optimizer Trigger */}
            <button
                onClick={onOptimizerClick}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-all"
                title="Route Optimizer"
            >
                <Route size={20} />
            </button>

        </div>
    );
}
