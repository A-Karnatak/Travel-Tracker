import {
    addVisitedCountry,
    getVisitedCountries,
    deleteVisitedCountry
} from "../services/visitedCountryService.js";


export async function addVisited(req, res) {
    try {
        const { countryId } = req.body;
        const userId = req.userId;

        if (!countryId) {
            return res.status(400).json({
                error: "Country ID is required"
            });
        }

        const visitedCountry = await addVisitedCountry(
            userId,
            countryId
        );

        res.status(201).json({
            message: "Country added to visited list",
            visitedCountry
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to add visited country"
        });
    }
}


export async function getVisited(req, res) {
    try {
        const userId = req.userId;

        const countries = await getVisitedCountries(userId);

        res.json(countries);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch visited countries"
        });
    }
}


export async function deleteVisited(req, res) {
    try {
        const userId = req.userId;
        const { countryId } = req.params;

        if (!countryId) {
            return res.status(400).json({
                error: "Country ID is required"
            });
        }

        const deletedCountry = await deleteVisitedCountry(
            userId,
            countryId
        );

        if (!deletedCountry) {
            return res.status(404).json({
                error: "Country not found in visited list"
            });
        }

        res.json({
            message: "Country removed from visited list"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to delete visited country"
        });
    }
}