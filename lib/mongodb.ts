import { MongoClient, MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI;
const options: MongoClientOptions = {
  // Read from a healthy replica instead of always hitting the primary.
  // Some Atlas nodes can stall on large result sets (projects contains
  // multi-megabyte base64 images) while the secondaries respond normally.
  readPreference: "secondaryPreferred",
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 20000,
};

type MongoCache = typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
  _mongoClientUri?: string;
};

function createClientPromise(): Promise<MongoClient> {
  if (!uri) {
    // Don't throw at import time - this crashes the whole app on platforms
    // where MONGODB_URI isn't configured. Actions catch the rejection and
    // fall back to static/default data.
    return Promise.reject(
      new Error('Invalid/Missing environment variable: "MONGODB_URI"')
    );
  }

  const client = new MongoClient(uri, options);
  const promise = client.connect();
  // Mark the rejection as handled so a cached-but-replaced promise can't
  // trigger an unhandled rejection. Callers still receive the real error.
  promise.catch(() => {});
  return promise;
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // Keep one client across HMR reloads, but rebuild it when the connection
  // string changes (for example after rotating the database password).
  const cache = global as MongoCache;

  if (!cache._mongoClientPromise || cache._mongoClientUri !== uri) {
    cache._mongoClientPromise?.then((client) => client.close()).catch(() => {});
    cache._mongoClientUri = uri;
    cache._mongoClientPromise = createClientPromise();
  }
  clientPromise = cache._mongoClientPromise;
} else {
  clientPromise = createClientPromise();
}

export async function withMongoTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label = "MongoDB operation"
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timeout after ${ms}ms`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

export default clientPromise;
