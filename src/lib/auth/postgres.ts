import { Pool } from "pg";
import 'dotenv/config';

const connectionString = process.env.POSTGRES_URL;
if (!connectionString) {
    throw new Error("POSTGRES_URL environment variable is not set");
}

export const pool = new Pool({
    connectionString: connectionString,
})