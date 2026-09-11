import express from "express";

import {
    addTrip,
    getTrips,
    getTrip,
    editTrip,
    removeTrip
} from "../controllers/tripController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, addTrip);

router.get("/", authenticateToken, getTrips);

router.get("/:id", authenticateToken, getTrip);

router.put("/:id", authenticateToken, editTrip);

router.delete("/:id", authenticateToken, removeTrip);

export default router;