import express from "express";

import {
    addVisited,
    getVisited,
    deleteVisited
} from "../controllers/visitedCountryController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, addVisited);

router.get("/", authenticateToken, getVisited);

router.delete("/:countryId", authenticateToken, deleteVisited);

export default router;