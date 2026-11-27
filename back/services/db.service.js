import { MongoClient } from "mongodb"
import dns from "node:dns"

const MONGO_URI = process.env.MONGO_URI
const MONGO_DB = process.env.MONGO_DB ?? "biblioteca"

if (MONGO_URI?.startsWith("mongodb+srv://")) dns.setServers(["8.8.8.8", "1.1.1.1"])

export const client = new MongoClient(MONGO_URI)
export const db = client.db(MONGO_DB)
