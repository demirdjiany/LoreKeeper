import express from "express";
import { prisma } from "./prisma.js";

const app = express();
app.use(express.json());

app.get("/health", async (req, res) => {
  const userCount = await prisma.user.count();

  res.json({
    message: "Hello world",
    userCount,
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server is running");
});
