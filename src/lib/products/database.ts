import { MongoClient, type Collection } from "mongodb";
import type { ProductRecord } from "@/lib/products/types";

const globalForMongo = globalThis as typeof globalThis & { mongoClient?: MongoClient };

export async function getProductsCollection(): Promise<Collection<ProductRecord>> {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("cluster.example.mongodb.net") || uri.includes("username:password@")) {
    throw new Error("MongoDB is not configured. Add your MongoDB connection string to .env.local.");
  }

  const client = globalForMongo.mongoClient ?? new MongoClient(uri);
  globalForMongo.mongoClient = client;
  await client.connect();
  return client.db().collection<ProductRecord>("products");
}
