'use server';

import { read } from '@/lib/neo4j';
import redis from '@/lib/redis';

export async function getNetworkTopology() {
    try {
        // Fetch Warehouses
        const warehouseResult = await read(`
      MATCH (w:Warehouse)
      RETURN w {.*} as warehouse
    `);
        const warehouses = warehouseResult.map((row) => row.warehouse);

        // Fetch Routes
        const routeResult = await read(`
      MATCH (a:Warehouse)-[r:CONNECTED_TO]->(b:Warehouse)
      RETURN a.id as from, b.id as to, r.distance_km as distance
    `);
        const routes = routeResult.map((row) => ({
            from: row.from,
            to: row.to,
            distance: row.distance,
        }));

        console.log('Warehouses:', warehouses);
        return { warehouses, routes };
    } catch (error) {
        console.error('Failed to fetch topology:', error);
        return { warehouses: [], routes: [] };
    }
}

export async function getVehiclePositions() {
    try {
        const vehicleIds = await redis.zRange('vehicles', 0, -1);

        if (vehicleIds.length === 0) return [];

        const positions = await redis.geoPos('vehicles', vehicleIds);

        // Also fetch status
        const statuses = await Promise.all(
            vehicleIds.map((id) => redis.get(`vehicle:${id}:status`))
        );

        const results = vehicleIds.map((id, index) => {
            const pos = positions[index];
            if (!pos) {
                console.warn(`Missing position for vehicle ${id}`);
                return null;
            }
            return {
                id,
                lat: parseFloat(pos.latitude),
                long: parseFloat(pos.longitude),
                status: statuses[index] || 'unknown',
            };
        }).filter(v => v !== null);

        console.log('Vehicle Positions:', results);
        return results;
    } catch (error) {
        console.error('Failed to fetch vehicle positions:', error);
        return [];
    }
}

export async function calculateShortestPath(startId, endId) {
    try {
        const result = await read(`
      MATCH (start:Warehouse {id: $startId}), (end:Warehouse {id: $endId})
      MATCH path = shortestPath((start)-[:CONNECTED_TO*]-(end))
      RETURN path
    `, { startId, endId });

        if (result.length === 0) return null;

        const path = result[0].path;
        const segments = path.segments.map(seg => ({
            start: { lat: seg.start.properties.lat, long: seg.start.properties.long },
            end: { lat: seg.end.properties.lat, long: seg.end.properties.long },
            relationship: seg.relationship.properties
        }));

        return segments;
    } catch (error) {
        console.error('Failed to calculate shortest path:', error);
        return null;
    }
}

export async function getRecentEvents() {
    try {
        // Read last 10 messages from stream
        const result = await redis.xRevRange('vehicle_telemetry', '+', '-', { COUNT: 10 });

        if (!result) return [];

        return result.map(msg => ({
            id: msg.id,
            vehicleId: msg.message.vehicle_id,
            speed: msg.message.speed,
            timestamp: parseInt(msg.id.split('-')[0])
        }));
    } catch (error) {
        console.error('Failed to fetch events:', error);
        return [];
    }
}

export async function simulateMovement() {
    try {
        const vehicleIds = await redis.zRange('vehicles', 0, -1);
        if (vehicleIds.length === 0) return { success: false, message: 'No vehicles found' };

        const positions = await redis.geoPos('vehicles', vehicleIds);

        const updates = vehicleIds.map((id, index) => {
            const pos = positions[index];
            if (!pos) return null;

            // Random walk: move by ~0.001 degrees (approx 100m)
            const latChange = (Math.random() - 0.5) * 0.002;
            const longChange = (Math.random() - 0.5) * 0.002;
            const newLat = parseFloat(pos.latitude) + latChange;
            const newLong = parseFloat(pos.longitude) + longChange;
            const newSpeed = (Math.random() * 100).toFixed(1);

            return { id, lat: newLat, long: newLong, speed: newSpeed };
        }).filter(u => u !== null);

        // Update Redis
        for (const u of updates) {
            // Update Geo
            await redis.geoAdd('vehicles', {
                longitude: u.long,
                latitude: u.lat,
                member: u.id
            });

            // Add to Stream
            await redis.xAdd('vehicle_telemetry', '*', {
                vehicle_id: u.id,
                lat: u.lat.toString(),
                long: u.long.toString(),
                speed: u.speed
            });
        }

        return { success: true, count: updates.length };
    } catch (error) {
        console.error('Simulation failed:', error);
        return { success: false, error: error.message };
    }
}

export async function checkGeofence() {
    try {
        // Define "City Center Zone" (Bengaluru)
        const centerLat = 12.9716;
        const centerLong = 77.5946;
        const radiusKm = 5;

        // Get all vehicle positions
        const vehicles = await getVehiclePositions();
        const alerts = [];

        for (const v of vehicles) {
            // Simple Haversine distance for demo
            const R = 6371; // Earth radius in km
            const dLat = (v.lat - centerLat) * Math.PI / 180;
            const dLon = (v.long - centerLong) * Math.PI / 180;
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(centerLat * Math.PI / 180) * Math.cos(v.lat * Math.PI / 180) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const distance = R * c;

            if (distance <= radiusKm) {
                alerts.push({
                    vehicleId: v.id,
                    message: `Vehicle ${v.id} is in the High Traffic Zone (${distance.toFixed(1)}km from center)`,
                    severity: 'warning'
                });
            }
        }

        return alerts;
    } catch (error) {
        console.error('Geofence check failed:', error);
        return [];
    }
}

export async function getCriticalHubs() {
    try {
        // Calculate Degree Centrality (Number of connections)
        const result = await read(`
      MATCH (w:Warehouse)-[r:CONNECTED_TO]-()
      RETURN w, count(r) as degree
      ORDER BY degree DESC
      LIMIT 3
    `);

        return result.map(row => ({
            name: row.w.properties.name,
            degree: row.degree.low || row.degree // Handle Neo4j Integer
        }));
    } catch (error) {
        console.error('Resilience check failed:', error);
        return [];
    }
}
