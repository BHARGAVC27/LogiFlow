import { getVehiclePositions } from '@/app/actions';
import { Truck, Navigation, Activity } from 'lucide-react';

export default async function VehiclesPage() {
    const vehicles = await getVehiclePositions();

    return (
        <div className="p-8 h-full overflow-y-auto">
            <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Truck className="text-blue-400" />
                Fleet Status
            </h1>

            <div className="grid gap-4">
                {vehicles.map((vehicle) => (
                    <div key={vehicle.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex items-center justify-between hover:border-blue-500/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-400">
                                <Truck size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Vehicle {vehicle.id}</h3>
                                <span className={`text-xs px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${vehicle.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                                    }`}>
                                    {vehicle.status}
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-8 text-slate-400">
                            <div className="flex items-center gap-2">
                                <Navigation size={16} />
                                <span className="font-mono text-sm">
                                    {vehicle.lat.toFixed(4)}, {vehicle.long.toFixed(4)}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Activity size={16} />
                                <span className="font-mono text-sm">Active</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
