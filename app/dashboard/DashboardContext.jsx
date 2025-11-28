'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { simulateMovement } from '@/app/actions';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
    const [simulationActive, setSimulationActive] = useState(false);
    const [showRoutes, setShowRoutes] = useState(true);

    useEffect(() => {
        let interval;
        if (simulationActive) {
            interval = setInterval(async () => {
                await simulateMovement();
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [simulationActive]);

    return (
        <DashboardContext.Provider value={{
            simulationActive,
            setSimulationActive,
            showRoutes,
            setShowRoutes
        }}>
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    return useContext(DashboardContext);
}
