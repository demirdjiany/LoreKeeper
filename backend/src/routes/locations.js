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

const renameSchema = z.object({
  name: z.string().trim().min(1, "Enter a location name"),
});

const loreSchema = z.object({
  lore: z.string(),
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

router.get("/region/:regionId", async (req, res) => {
  const result = z.uuid().safeParse(req.params.regionId);

  //validate regionId
  if (!result.success) {
    return res.status(400).json({
      message: "Invalid region ID",
    });
  }

  //finds the first region the database returns
  const region = await prisma.region.findFirst({
    where: {
      id: req.params.regionId,
      userId: req.userId,
    },
  });

  //checks if region is found
  if (!region) {
    return res.status(404).json({
      message: "region is not found",
    });
  }

  //retrieves the locations inside the region
  const locations = await prisma.location.findMany({
    where: {
      regionId: region.id,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return res.status(200).json({
    message: "locations retrieved successfully",
    locations: locations,
  });
});

router.patch("/:id", async (req, res) => {
  const result = renameSchema.safeParse(req.body);

  //validates the result
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //updates location name
  const updatedLocation = await prisma.location.updateMany({
    where: {
      id: req.params.id,
      region: {
        userId: req.userId,
      },
    },
    data: {
      name: result.data.name,
    },
  });

  //validates if it was successfull
  if (updatedLocation.count === 0) {
    return res.status(404).json({
      message: "Failed to update location",
    });
  }

  return res.status(200).json({
    message: "successfully updated location",
  });
});

router.delete("/:id", async (req, res) => {
  //delete location in the database
  const deletedLocation = await prisma.location.deleteMany({
    where: {
      id: req.params.id,
      region: {
        userId: req.userId,
      },
    },
  });

  //validates the delete was successfull
  if (deletedLocation.count === 0) {
    return res.status(404).json({
      message: "failed to delete location",
    });
  }

  return res.status(200).json({
    message: "successfully deleted location",
  });
});

router.get("/:id", async (req, res) => {
  //returns the selected location from the database
  const location = await prisma.location.findFirst({
    where: {
      id: req.params.id,
      region: {
        userId: req.userId,
      },
    },
  });

  //checks if a location exists
  if (!location) {
    return res.status(404).json({
      message: "Location not found",
    });
  }

  return res.status(200).json({
    location: location,
  });
});

router.patch("/:id/lore", async (req, res) => {
  const result = loreSchema.safeParse(req.body);

  //validates result
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //update the lore
  const updatedLore = await prisma.location.updateMany({
    where: {
      id: req.params.id,
      region: {
        userId: req.userId,
      },
    },
    data: {
      lore: result.data.lore,
    },
  });

  //checks if the lore was updated
  if (updatedLore.count === 0) {
    return res.status(404).json({
      message: "failed to update the lore",
    });
  }

  return res.status(200).json({
    message: "successfully updated the lore",
  });
});

export default router;
