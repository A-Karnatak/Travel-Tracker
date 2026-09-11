import db from "./config/db.js";
import countries from "./data/countries.js";

async function seedCountries() {
    try {
        for (const country of countries) {
            await db.query(
                `INSERT INTO countries (country_code, country_name, continent)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (country_code) DO NOTHING`,
                [country.code, country.name, country.continent]
            );
        }

        console.log(`Seeded ${countries.length} countries`);
    } catch (error) {
        console.error("Error seeding countries:", error);
    } finally {
        await db.end();
    }
}

seedCountries();