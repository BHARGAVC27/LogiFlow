'use client';

import { useState } from 'react';
import { calculateShortestPath } from '@/app/actions';
import { Navigation } from 'lucide-react';

export default function RouteOptimizer({ warehouses, onPathFound }) {
    const [startId, setStartId] = useState('');
    const [endId, setEndId] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCalculate = async () => {
        if (!startId || !endId) return;
        setLoading(true);
        const path = await calculateShortestPath(startId, endId);
        onPathFound(path);
        setLoading(false);
    };

    return (
        <div className="absolute top-4 right-4 z-[1000] bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl w-80">
            <div className="flex items-center gap-2 mb-4">
                <Navigation className="text-blue-400" size={20} />
                <h3 className="font-bold text-white">Route Optimizer</h3>
            </div>

            <div className="space-y-3">
                <div>
                    <label className="text-xs text-slate-400 block mb-1">Start Warehouse</label>
                    <select
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded p-2 text-sm"
                        value={startId}
                        onChange={(e) => setStartId(e.target.value)}
                    >
                        <option value="">Select Start...</option>
                        {warehouses.map(w => (
                            <option key={w.id} value={w.id}>{w.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="text-xs text-slate-400 block mb-1">Destination Warehouse</label>
                    <select
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded p-2 text-sm"
                        value={endId}
                        onChange={(e) => setEndId(e.target.value)}
                    >
                        <option value="">Select Destination...</option>
                        {warehouses.map(w => (
                            <option key={w.id} value={w.id}>{w.name}</option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={handleCalculate}
                    disabled={loading || !startId || !endId}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Calculating...' : 'Find Shortest Path'}
                </button>
            </div>
        </div>
    );
}
