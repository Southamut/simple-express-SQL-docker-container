import * as pg from "pg";

const { Pool } = pg.default;

// เชื่อมต่อ DB โดยดึงค่าจาก Environment Variables ใน docker-compose
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

export default pool;
