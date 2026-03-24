import pool from "./utils/db.js";
import express from "express";

const app = express();
app.use(express.json()); // สำคัญ: เพื่อให้รับ JSON จาก Body ได้

// ฟังก์ชันสร้าง Table (ทำงานเฉพาะตอน Start ครั้งแรก)
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT
      );
    `);
    console.log("✅ Database & Table ready");
  } catch (err) {
    console.error("❌ DB Init Error:", err.message);
  }
};
initDb();

// --- CRUD Routes ---

// 1. [CREATE] - เพิ่มข้อมูลใหม่
app.post("/items", async (req, res) => {
  const { title, description } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO items (title, description) VALUES ($1, $2) RETURNING *",
      [title, description],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. [READ] - ดึงข้อมูลทั้งหมด
app.get("/items", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM items ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. [UPDATE] - แก้ไขข้อมูลตาม ID
app.put("/items/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  try {
    const result = await pool.query(
      "UPDATE items SET title = $1, description = $2 WHERE id = $3 RETURNING *",
      [title, description, id],
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: "Not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. [DELETE] - ลบข้อมูลตาม ID
app.delete("/items/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM items WHERE id = $1", [id]);
    res.json({ message: `Item ${id} deleted successfully` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
