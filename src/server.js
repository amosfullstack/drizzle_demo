const express = require("express");
const { eq } = require("drizzle-orm");

const { db } = require("./db");
const { users } = require("./db/schema");

const app = express();
app.use(express.json());

app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const result = await db
      .insert(users)
      .values({ name, email, password })
      .returning();

    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to create user" });
  }
});

app.get("/users", async (req, res) => {
  const result = await db.select().from(users);
  res.json(result);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
