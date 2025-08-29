import { DATABASE_URL } from "@/constants/getEnv";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export default pool;

