import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
const dbName = process.env.DB_NAME || "wedplan";

if (!uri) {
  throw new Error("Please add MONGODB_URI to your .env.local");
}

const globalForMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
};

function getClient(): MongoClient {
  if (!globalForMongo._mongoClient) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 0,
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    client.on("topologyClosed", () => {
      globalForMongo._mongoClient = undefined;
    });

    globalForMongo._mongoClient = client;
  }
  return globalForMongo._mongoClient;
}

const client = getClient();

export const db = client.db(dbName);
export default client;