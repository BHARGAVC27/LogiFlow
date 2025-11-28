import { getNetworkTopology, getVehiclePositions } from '@/app/actions';
import MapWrapper from '@/components/Map/MapWrapper';

export default async function MapPage() {
    const { warehouses, routes } = await getNetworkTopology();
    const vehicles = await getVehiclePositions();

    return (
        <div className="w-full h-full relative">
            <MapWrapper
                warehouses={warehouses}
                routes={routes}
                initialVehicles={vehicles}
            />
        </div>
    );
}
