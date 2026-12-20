import express from "express";
import { z } from "zod";
import authenticateToken from "../middleware/auth.js";
import { prisma } from "../prisma.js";

//creating a router that authenticates the users token
const router = express.Router();
router.use(authenticateToken);

const locationSchema = z.object({
  name: z.string().trim().min(1, "Enter a location name"),
  regionId: z.uuid("Invalid region Id"),
});

router.post("/", async (req, res) => {
  const result = locationSchema.safeParse(req.body);

  //validate result
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //finds the first region the database returns
  const region = await prisma.region.findFirst({
    where: {
      id: result.data.regionId,
      userId: req.userId,
    },
  });

  //checks if it found a region
  if (!region) {
    return res.status(404).json({
      message: "Region not found",
    });
  }

  //create new location
  const newLocation = await prisma.location.create({
    data: {
      name: result.data.name,
      regionId: region.id,
    },
  });

  return res.status(201).json({
    message: "Location created successfully",
    location: newLocation,
  });
});

export default router;
