import { getNetworkTopology, getVehiclePositions } from '@/app/actions';
import MapWrapper from '@/components/Map/MapWrapper';

export default async function DashboardPage() {
    const { warehouses, routes } = await getNetworkTopology();
    const vehicles = await getVehiclePositions();

    return (
        <div className="w-full h-full relative">
            {/* Overlay Stats */}
            <div className="absolute top-4 left-4 z-[1000] flex gap-4">
                <StatCard label="Warehouses" value={warehouses.length} />
                <StatCard label="Active Vehicles" value={vehicles.length} />
                <StatCard label="Total Routes" value={routes.length} />
            </div>

            <MapWrapper
                warehouses={warehouses}
                routes={routes}
                initialVehicles={vehicles}
            />
        </div>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-xl min-w-[140px]">
            <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">{label}</p>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
    );
}
