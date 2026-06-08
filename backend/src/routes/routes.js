import express from "express";

import { startOutreach } from "../controllers/mainController.js";

const router = express.Router();

router.post("/test-system", startOutreach);

export default router;
