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

router.get("/", async (req, res) => {
  //get the users regions from the database
  const regions = await prisma.region.findMany({
    where: {
      userId: req.userId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return res.status(200).json({
    regions: regions,
  });
});

router.patch("/:id", async (req, res) => {
  const result = regionSchema.safeParse(req.body);

  //validates the result
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //get updated region name
  const updatedRegion = await prisma.region.updateMany({
    where: {
      id: req.params.id,
      userId: req.userId,
    },
    data: {
      name: result.data.name,
    },
  });

  //validate the update
  if (updatedRegion.count === 0) {
    return res.status(404).json({
      message: "region not found",
    });
  }

  return res.status(200).json({
    message: "region renamed successfully",
  });
});

router.delete("/:id", async (req, res) => {
  //delete regions (and locations if they are in it)
  const deletedRegion = await prisma.region.deleteMany({
    where: {
      id: req.params.id,
      userId: req.userId,
    },
  });

  //validate the delete
  if (deletedRegion.count === 0) {
    return res.status(404).json({
      message: "region not found",
    });
  }

  return res.status(200).json({
    message: "region successfully deleted",
  });
});

export default router;
