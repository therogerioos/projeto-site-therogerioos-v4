// /api/lib/mongo.ts
import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGO_URL!;
const client = new MongoClient(uri);

let dbPromise: Promise<Db> | null = null;

export async function getDb(): Promise<Db> {
  if (!dbPromise) {
    dbPromise = client.connect().then((c) => c.db("app"));
  }
  return dbPromise;
}

