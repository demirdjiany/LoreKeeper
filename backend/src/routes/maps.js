import express from "express";
import multer from "multer";
import sharp from "sharp";
import authenticateToken from "../middleware/auth.js";
import { prisma } from "../prisma.js";
import { supabase } from "../supabase.js";

//create router
const router = express.Router();
router.use(authenticateToken);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
});

router.post("/", upload.single("image"), async (req, res) => {
  //check if a file is being sent
  if (!req.file) {
    return res.status(400).json({
      message: "Please select an image",
    });
  }

  let metadata;

  try {
    //get the metadata of the image
    metadata = await sharp(req.file.buffer).metadata();
  } catch {
    return res.status(400).json({
      message: "Invalid image file",
    });
  }
  const allowedFormats = ["jpeg", "png", "webp"];

  //validating the format of the image
  if (!allowedFormats.includes(metadata.format)) {
    return res.status(400).json({
      message: "Only JPEG, PNG, and WebP images are supported",
    });
  }

  const imagePath = `${req.userId}/${crypto.randomUUID()}.${metadata.format}`;

  //uploading the image
  const { data, error } = await supabase.storage
    .from("world-maps")
    .upload(imagePath, req.file.buffer, {
      contentType: `image/${metadata.format}`,
      upsert: false,
    });

  //checks for an error
  if (error) {
    return res.status(500).json({
      message: "failed to upload world map",
    });
  }

  let newMap;

  try {
    //create newMap
    newMap = await prisma.worldMap.create({
      data: {
        imagePath: data.path,
        width: metadata.width,
        height: metadata.height,
        userId: req.userId,
      },
    });
  } catch {
    await supabase.storage.from("world-maps").remove([data.path]);
    return res.status(500).json({
      message: "failed to save world map",
    });
  }

  return res.status(201).json({
    message: "World map uploaded successfully",
    map: newMap,
  });
});

export default router;
