import {
    createTrip,
    getUserTrips,
    getTripById,
    updateTrip,
    deleteTrip
} from "../services/tripService.js";


export async function addTrip(req, res) {
    try {
        const {
            title,
            description,
            startDate,
            endDate,
            countryIds
        } = req.body;

        const userId = req.userId;

        if (!title || !startDate || !endDate) {
            return res.status(400).json({
                error: "Title, start date and end date are required"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                error: "End date cannot be before start date"
            });
        }

        if (!Array.isArray(countryIds) || countryIds.length === 0) {
            return res.status(400).json({
                error: "At least one country is required"
            });
        }

        const trip = await createTrip(
            userId,
            title.trim(),
            description?.trim() || null,
            startDate,
            endDate,
            countryIds
        );

        res.status(201).json({
            message: "Trip created successfully",
            trip
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to create trip"
        });
    }
}


export async function getTrips(req, res) {
    try {
        const userId = req.userId;

        const trips = await getUserTrips(userId);

        res.json(trips);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch trips"
        });
    }
}


export async function getTrip(req, res) {
    try {
        const userId = req.userId;
        const { id } = req.params;

        const trip = await getTripById(userId, id);

        if (!trip) {
            return res.status(404).json({
                error: "Trip not found"
            });
        }

        res.json(trip);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch trip"
        });
    }
}


export async function editTrip(req, res) {
    try {
        const {
            title,
            description,
            startDate,
            endDate,
            countryIds
        } = req.body;

        const userId = req.userId;
        const { id } = req.params;

        if (!title || !startDate || !endDate) {
            return res.status(400).json({
                error: "Title, start date and end date are required"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                error: "End date cannot be before start date"
            });
        }

        if (!Array.isArray(countryIds) || countryIds.length === 0) {
            return res.status(400).json({
                error: "At least one country is required"
            });
        }

        const trip = await updateTrip(
            userId,
            id,
            title.trim(),
            description?.trim() || null,
            startDate,
            endDate,
            countryIds
        );

        if (!trip) {
            return res.status(404).json({
                error: "Trip not found"
            });
        }

        res.json({
            message: "Trip updated successfully",
            trip
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to update trip"
        });
    }
}


export async function removeTrip(req, res) {
    try {
        const userId = req.userId;
        const { id } = req.params;

        const trip = await deleteTrip(userId, id);

        if (!trip) {
            return res.status(404).json({
                error: "Trip not found"
            });
        }

        res.json({
            message: "Trip deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to delete trip"
        });
    }
}