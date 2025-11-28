import neo4j from 'neo4j-driver';

const NEO4J_URI = process.env.NEO4J_URI;
const NEO4J_USERNAME = process.env.NEO4J_USERNAME;
const NEO4J_PASSWORD = process.env.NEO4J_PASSWORD;

let driver;

if (!NEO4J_URI || !NEO4J_USERNAME || !NEO4J_PASSWORD) {
  console.warn('Neo4j environment variables are missing!');
}

if (process.env.NODE_ENV === 'production') {
  driver = neo4j.driver(NEO4J_URI, neo4j.auth.basic(NEO4J_USERNAME, NEO4J_PASSWORD));
} else {
  if (!global.neo4jDriver) {
    global.neo4jDriver = neo4j.driver(NEO4J_URI, neo4j.auth.basic(NEO4J_USERNAME, NEO4J_PASSWORD));
  }
  driver = global.neo4jDriver;
}

export default driver;

export async function read(cypher, params = {}) {
  const session = driver.session();
  try {
    const res = await session.executeRead((tx) => tx.run(cypher, params));
    return res.records.map((record) => record.toObject());
  } finally {
    await session.close();
  }
}

export async function write(cypher, params = {}) {
  const session = driver.session();
  try {
    const res = await session.executeWrite((tx) => tx.run(cypher, params));
    return res.records.map((record) => record.toObject());
  } finally {
    await session.close();
  }
}
