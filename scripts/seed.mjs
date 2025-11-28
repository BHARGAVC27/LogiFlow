import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import neo4j from 'neo4j-driver';
import { createClient } from 'redis';

const NEO4J_URI = process.env.NEO4J_URI;
const NEO4J_USERNAME = process.env.NEO4J_USERNAME;
const NEO4J_PASSWORD = process.env.NEO4J_PASSWORD;
const REDIS_URL = process.env.REDIS_URL;

async function seed() {
    console.log('🌱 Starting seed...');

    // Connect to Neo4j
    const driver = neo4j.driver(NEO4J_URI, neo4j.auth.basic(NEO4J_USERNAME, NEO4J_PASSWORD));
    const session = driver.session();

    // Connect to Redis
    const redis = createClient({ url: REDIS_URL });
    await redis.connect();

    try {
        // 1. Clear Data
        console.log('🧹 Clearing old data...');
        await session.run('MATCH (n) DETACH DELETE n');
        await redis.flushAll();

        // 2. Create Warehouses (Bengaluru - Major Hubs)
        console.log('🏭 Creating Warehouses in Bengaluru...');
        const warehouses = [
            { id: 'w1', name: 'Electronic City Hub', lat: 12.8452, long: 77.6602, capacity: 12000 },
            { id: 'w2', name: 'Whitefield Depot', lat: 12.9698, long: 77.7500, capacity: 8000 },
            { id: 'w3', name: 'Yelahanka Center', lat: 13.1007, long: 77.5963, capacity: 9500 },
            { id: 'w4', name: 'Kengeri Annex', lat: 12.9081, long: 77.4871, capacity: 6000 },
            { id: 'w5', name: 'Koramangala Terminal', lat: 12.9352, long: 77.6245, capacity: 10000 },
            { id: 'w6', name: 'Yeshwanthpur Junction', lat: 13.0285, long: 77.5463, capacity: 11000 },
            { id: 'w7', name: 'Hebbal Logistics', lat: 13.0359, long: 77.5970, capacity: 7000 },
            { id: 'w8', name: 'Marathahalli Storage', lat: 12.9591, long: 77.6974, capacity: 8500 },
            { id: 'w9', name: 'Bannerghatta Cold Chain', lat: 12.8958, long: 77.6018, capacity: 5000 },
            { id: 'w10', name: 'Indiranagar Express', lat: 12.9719, long: 77.6412, capacity: 6500 },
            { id: 'w11', name: 'Jayanagar Distribution', lat: 12.9250, long: 77.5938, capacity: 7500 },
            { id: 'w12', name: 'Malleshwaram Depot', lat: 13.0031, long: 77.5643, capacity: 6000 },
            { id: 'w13', name: 'Peenya Industrial Hub', lat: 13.0329, long: 77.5273, capacity: 15000 },
            { id: 'w14', name: 'KR Puram Gateway', lat: 13.0075, long: 77.6959, capacity: 9000 },
            { id: 'w15', name: 'Banashankari Center', lat: 12.9155, long: 77.5560, capacity: 7000 }
        ];

        for (const w of warehouses) {
            await session.run(
                `CREATE (w:Warehouse {id: $id, name: $name, lat: $lat, long: $long, capacity: $capacity})`,
                w
            );
        }

        // 3. Create Routes (Mesh Network)
        console.log('🛣️ Creating Routes...');
        // Connect each warehouse to 3 nearest neighbors to create a realistic mesh
        const routes = [];

        function getDistance(w1, w2) {
            const R = 6371; // km
            const dLat = (w2.lat - w1.lat) * Math.PI / 180;
            const dLon = (w2.long - w1.long) * Math.PI / 180;
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(w1.lat * Math.PI / 180) * Math.cos(w2.lat * Math.PI / 180) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c;
        }

        for (let i = 0; i < warehouses.length; i++) {
            const current = warehouses[i];
            // Find distances to all other warehouses
            const others = warehouses.filter(w => w.id !== current.id).map(w => ({
                ...w,
                dist: getDistance(current, w)
            }));

            // Sort by distance and take top 3
            others.sort((a, b) => a.dist - b.dist);
            const nearest = others.slice(0, 3);

            for (const neighbor of nearest) {
                // Avoid duplicate routes (only add if id1 < id2)
                if (current.id < neighbor.id) {
                    routes.push({
                        from: current.id,
                        to: neighbor.id,
                        distance: parseFloat(neighbor.dist.toFixed(1))
                    });
                }
            }
        }

        // Add a few long-distance "Express" routes
        routes.push({ from: 'w1', to: 'w3', distance: getDistance(warehouses[0], warehouses[2]) }); // E-City to Yelahanka
        routes.push({ from: 'w2', to: 'w13', distance: getDistance(warehouses[1], warehouses[12]) }); // Whitefield to Peenya

        for (const r of routes) {
            await session.run(
                `MATCH (a:Warehouse {id: $from}), (b:Warehouse {id: $to})
                 CREATE (a)-[:CONNECTED_TO {distance_km: $distance}]->(b)
                 CREATE (b)-[:CONNECTED_TO {distance_km: $distance}]->(a)`, // Bi-directional
                r
            );
        }

        // 4. Create Vehicles (Neo4j + Redis)
        console.log('🚚 Creating Vehicles...');
        const vehicles = [];
        const vehicleTypes = ['Truck', 'Van', 'Lorry', 'Drone'];
        const vehicleStatuses = ['active', 'idle', 'maintenance', 'delivering'];

        for (let i = 1; i <= 50; i++) {
            // Distribute vehicles around warehouses
            const baseWarehouse = warehouses[Math.floor(Math.random() * warehouses.length)];

            vehicles.push({
                id: `v${i}`,
                type: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
                status: vehicleStatuses[Math.floor(Math.random() * vehicleStatuses.length)],
                // Spawn near a warehouse with some jitter
                lat: baseWarehouse.lat + (Math.random() - 0.5) * 0.02,
                long: baseWarehouse.long + (Math.random() - 0.5) * 0.02,
            });
        }

        for (const v of vehicles) {
            // Neo4j: Static info
            await session.run(
                `CREATE (v:Vehicle {id: $id, type: $type, status: $status})`,
                v
            );

            // Redis: Geo & Status
            await redis.geoAdd('vehicles', {
                longitude: v.long,
                latitude: v.lat,
                member: v.id
            });

            await redis.set(`vehicle:${v.id}:status`, v.status);

            // Initial Stream Data
            await redis.xAdd('vehicle_telemetry', '*', {
                vehicle_id: v.id,
                lat: v.lat.toString(),
                long: v.long.toString(),
                speed: (Math.random() * 80).toFixed(1)
            });
        }

        console.log('✅ Seed complete!');
    } catch (error) {
        console.error('❌ Seed failed:', error);
    } finally {
        await session.close();
        await driver.close();
        await redis.disconnect();
    }
}

seed();
