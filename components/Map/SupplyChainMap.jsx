'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getVehiclePositions } from '@/app/actions';

// Fix Leaflet default icon issue
const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl,
});

// Custom Icons
const warehouseIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const vehicleIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function MapController({ warehouses }) {
    const map = useMap();

    useEffect(() => {
        if (warehouses && warehouses.length > 0) {
            const validWarehouses = warehouses.filter(w => isValidCoordinate(w.lat, w.long));
            if (validWarehouses.length > 0) {
                const bounds = L.latLngBounds(validWarehouses.map(w => [w.lat, w.long]));
                map.fitBounds(bounds, { padding: [50, 50] });
            }
        }
    }, [map, warehouses]);

    return null;
}

function isValidCoordinate(lat, long) {
    return typeof lat === 'number' && !isNaN(lat) && typeof long === 'number' && !isNaN(long);
}

export default function SupplyChainMap({ warehouses = [], routes = [], initialVehicles = [], optimizedPath = null, onVehicleSelect }) {
    const [vehicles, setVehicles] = useState(initialVehicles);

    useEffect(() => {
        const interval = setInterval(async () => {
            const updatedVehicles = await getVehiclePositions();
            setVehicles(updatedVehicles);
        }, 2000); // Poll every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <MapContainer
            center={[12.9716, 77.5946]}
            zoom={11}
            style={{ height: '100%', width: '100%', background: '#0f172a' }}
            className="z-0"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            <MapController warehouses={warehouses} />

            {/* Optimized Path */}
            {optimizedPath && optimizedPath.map((seg, idx) => (
                <Polyline
                    key={`opt-path-${idx}`}
                    positions={[[seg.start.lat, seg.start.long], [seg.end.lat, seg.end.long]]}
                    pathOptions={{ color: '#10b981', weight: 5, opacity: 0.8 }}
                />
            ))}

            {/* Routes */}
            {routes.map((route, idx) => {
                const from = warehouses.find(w => w.id === route.from);
                const to = warehouses.find(w => w.id === route.to);

                if (!from || !to || !isValidCoordinate(from.lat, from.long) || !isValidCoordinate(to.lat, to.long)) {
                    return null;
                }

                return (
                    <Polyline
                        key={`route-${idx}`}
                        positions={[[from.lat, from.long], [to.lat, to.long]]}
                        pathOptions={{ color: '#3b82f6', weight: 2, opacity: 0.5, dashArray: '5, 10' }}
                    />
                );
            })}

            {/* Warehouses */}
            {warehouses.map((w) => {
                if (!isValidCoordinate(w.lat, w.long)) return null;
                return (
                    <Marker key={w.id} position={[w.lat, w.long]} icon={warehouseIcon}>
                        <Popup className="custom-popup">
                            <div className="p-2">
                                <h3 className="font-bold text-slate-900">{w.name}</h3>
                                <p className="text-slate-600 text-sm">Capacity: {w.capacity}</p>
                            </div>
                        </Popup>
                    </Marker>
                );
            })}

            {/* Vehicles */}
            {vehicles.map((v) => {
                if (!isValidCoordinate(v.lat, v.long)) return null;
                return (
                    <Marker
                        key={v.id}
                        position={[v.lat, v.long]}
                        icon={vehicleIcon}
                        eventHandlers={{
                            click: () => onVehicleSelect && onVehicleSelect(v),
                        }}
                    >
                        <Popup>
                            <div className="p-2">
                                <h3 className="font-bold text-slate-900">Vehicle {v.id}</h3>
                                <p className="text-slate-600 text-sm">Status: {v.status}</p>
                            </div>
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
}
