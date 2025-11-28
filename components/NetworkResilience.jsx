'use client';

import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import { getCriticalHubs } from '@/app/actions';

export default function NetworkResilience() {
    const [hubs, setHubs] = useState([]);

    useEffect(() => {
        getCriticalHubs().then(setHubs);
    }, []);

    return (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-[1000] w-80 bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl animate-in slide-in-from-bottom-5 fade-in duration-300">
            <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                <Activity size={16} className="text-indigo-400" />
                Network Health Analysis
            </h3>
            <p className="text-xs text-slate-400 mb-4">
                Top critical hubs by centrality. High risk of bottleneck.
            </p>

            <div className="space-y-2">
                {hubs.map((hub, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-800/50 p-2 rounded border-l-2 border-indigo-500">
                        <span className="text-sm text-slate-200">{hub.name}</span>
                        <span className="text-xs font-mono bg-indigo-500/10 text-indigo-300 px-2 py-1 rounded">
                            Score: {hub.degree}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
