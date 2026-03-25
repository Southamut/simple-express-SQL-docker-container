import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
app.use(express.json()); // สำคัญ: เพื่อให้รับ JSON จาก Body ได้

// --- CRUD Routes ---

// [CREATE]
app.post("/items", async (req, res) => {
  const { title, description } = req.body;
  const newItem = await prisma.item.create({
    data: { title, description },
  });
  res.json(newItem);
});

// [READ]
app.get("/items", async (req, res) => {
  const items = await prisma.item.findMany();
  res.json(items);
});

// [UPDATE]
app.put("/items/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const updated = await prisma.item.update({
    where: { id: parseInt(id) },
    data: { title, description },
  });
  res.json(updated);
});

// [DELETE]
app.delete("/items/:id", async (req, res) => {
  const { id } = req.params;
  await prisma.item.delete({ where: { id: parseInt(id) } });
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("🚀 Prisma API ready at :3000"));
