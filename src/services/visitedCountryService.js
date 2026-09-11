import db from "../config/db.js";

export async function addVisitedCountry(userId, countryId) {
    const result = await db.query(
        `INSERT INTO visited_countries (user_id, country_id, visited_at)
         VALUES ($1, $2, CURRENT_DATE)
         RETURNING id, user_id, country_id, visited_at`,
        [userId, countryId]
    );

    return result.rows[0];
}


export async function getVisitedCountries(userId) {
    const result = await db.query(
        `SELECT 
            vc.id,
            vc.country_id,
            c.country_code,
            c.country_name,
            c.continent,
            vc.visited_at
         FROM visited_countries vc
         JOIN countries c
             ON vc.country_id = c.id
         WHERE vc.user_id = $1
         ORDER BY vc.visited_at DESC`,
        [userId]
    );

    return result.rows;
}


export async function deleteVisitedCountry(userId, countryId) {
    const result = await db.query(
        `DELETE FROM visited_countries
         WHERE user_id = $1 AND country_id = $2
         RETURNING id, country_id`,
        [userId, countryId]
    );

    return result.rows[0];
}