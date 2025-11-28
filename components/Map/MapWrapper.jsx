'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import RouteOptimizer from '@/components/RouteOptimizer';
import EventLog from '@/components/EventLog';
import VehicleAnalytics from '@/components/VehicleAnalytics';
import ControlBar from '@/components/ControlBar';
import Geofencing from '@/components/Geofencing';
import NetworkResilience from '@/components/NetworkResilience';
import { useDashboard } from '@/app/dashboard/DashboardContext';

const SupplyChainMap = dynamic(() => import('./SupplyChainMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-500">
            Loading Map...
        </div>
    ),
});

export default function MapWrapper(props) {
    const [optimizedPath, setOptimizedPath] = useState(null);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [mounted, setMounted] = useState(false);
    const [showResilience, setShowResilience] = useState(false);
    const [showGeofencing, setShowGeofencing] = useState(true);
    const [showOptimizer, setShowOptimizer] = useState(false);

    const { simulationActive, setSimulationActive, showRoutes, setShowRoutes } = useDashboard();

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            {mounted && (
                <>
                    <ControlBar
                        simulationActive={simulationActive}
                        setSimulationActive={setSimulationActive}
                        showRoutes={showRoutes}
                        setShowRoutes={setShowRoutes}
                        showResilience={showResilience}
                        setShowResilience={setShowResilience}
                        showGeofencing={showGeofencing}
                        setShowGeofencing={setShowGeofencing}
                        onOptimizerClick={() => setShowOptimizer(!showOptimizer)}
                    />

                    {showGeofencing && <Geofencing />}
                    {showResilience && <NetworkResilience />}

                    {showOptimizer && (
                        <div className="absolute top-20 left-4 z-[1000]">
                            <RouteOptimizer
                                warehouses={props.warehouses}
                                onPathFound={setOptimizedPath}
                            />
                        </div>
                    )}

                    <EventLog />
                    <VehicleAnalytics selectedVehicle={selectedVehicle} />
                </>
            )}
            <SupplyChainMap
                {...props}
                routes={showRoutes ? props.routes : []}
                optimizedPath={optimizedPath}
                onVehicleSelect={setSelectedVehicle}
            />
        </>
    );
}
