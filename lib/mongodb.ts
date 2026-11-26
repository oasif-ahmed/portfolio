import { MongoClient, MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI;
const options: MongoClientOptions = {
  // Fail fast when MongoDB is unreachable (e.g. bad URI, IP not allowlisted).
  // Without this, the driver defaults to ~30s server selection, which makes
  // pages feel stuck even though our actions have their own timeout races.
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
};

let clientPromise: Promise<MongoClient>;

if (!uri) {
  // Don't throw at import time - this crashes the whole app on platforms
  // where MONGODB_URI isn't configured. Actions catch the rejection and
  // fall back to static/default data.
  clientPromise = Promise.reject(
    new Error('Invalid/Missing environment variable: "MONGODB_URI"')
  );
} else if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  const globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  const client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;