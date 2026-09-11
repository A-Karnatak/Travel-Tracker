import { searchCountry } from "../services/countryService.js";

export async function getCountries(req, res) {
    try {
        const { name } = req.query;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                error: "Country name is required"
            });
        }

        const countries = await searchCountry(name);

        res.json(countries);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to search countries"
        });
    }
}