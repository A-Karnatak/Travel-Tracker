import db from "../config/db.js";

export async function searchCountry(name) {
    const result = await db.query(
        `SELECT id, country_code, country_name, continent
         FROM countries
         WHERE LOWER(country_name) LIKE $1
         ORDER BY country_name
         LIMIT 10`,
        [`%${name.toLowerCase()}%`]
    );

    return result.rows;
}