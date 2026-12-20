import express from "express";
import { z } from "zod";
import authenticateToken from "../middleware/auth.js";
import { prisma } from "../prisma.js";

//creating a router that authenticates the users token
const router = express.Router();
router.use(authenticateToken);

//creating a region schema
const regionSchema = z.object({
  name: z.string().trim().min(1, "Enter a region name"),
});

//creates a new region
router.post("/", async (req, res) => {
  const result = regionSchema.safeParse(req.body);

  //validates the result
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //creates a region in the database
  const newRegion = await prisma.region.create({
    data: {
      name: result.data.name,
      userId: req.userId,
    },
  });

  return res.status(201).json({
    message: "Region created successfully",
    region: newRegion,
  });
});

export default router;
