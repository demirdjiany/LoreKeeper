import express from "express";
import authenticateToken from "../middleware/auth.js";

//creating a router that authenticates the users token
const router = express.Router();
router.use(authenticateToken);

export default router;
