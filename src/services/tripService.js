import db from "../config/db.js";

export async function createTrip(
    userId,
    title,
    description,
    startDate,
    endDate,
    countryIds
) {
    const client = await db.connect();

    try {
        await client.query("BEGIN");

        const tripResult = await client.query(
            `INSERT INTO trips
                (user_id, title, description, start_date, end_date)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, user_id, title, description, start_date, end_date, created_at`,
            [userId, title, description, startDate, endDate]
        );

        const trip = tripResult.rows[0];

        for (const countryId of countryIds) {
            await client.query(
                `INSERT INTO trip_countries (trip_id, country_id)
                 VALUES ($1, $2)`,
                [trip.id, countryId]
            );

            await client.query(
                `INSERT INTO visited_countries
                    (user_id, country_id, visited_at)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (user_id, country_id) DO NOTHING`,
                [userId, countryId, startDate]
            );
        }

        await client.query("COMMIT");

        return trip;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}


export async function getUserTrips(userId) {
    const result = await db.query(
        `SELECT
            t.id,
            t.title,
            t.description,
            t.start_date,
            t.end_date,
            t.created_at,
            COALESCE(
                json_agg(
                    json_build_object(
                        'id', c.id,
                        'country_code', c.country_code,
                        'country_name', c.country_name,
                        'continent', c.continent
                    )
                ) FILTER (WHERE c.id IS NOT NULL),
                '[]'
            ) AS countries
         FROM trips t
         LEFT JOIN trip_countries tc
             ON t.id = tc.trip_id
         LEFT JOIN countries c
             ON tc.country_id = c.id
         WHERE t.user_id = $1
         GROUP BY t.id
         ORDER BY t.start_date DESC`,
        [userId]
    );

    return result.rows;
}


export async function getTripById(userId, tripId) {
    const result = await db.query(
        `SELECT
            t.id,
            t.title,
            t.description,
            t.start_date,
            t.end_date,
            t.created_at,
            COALESCE(
                json_agg(
                    json_build_object(
                        'id', c.id,
                        'country_code', c.country_code,
                        'country_name', c.country_name,
                        'continent', c.continent
                    )
                ) FILTER (WHERE c.id IS NOT NULL),
                '[]'
            ) AS countries
         FROM trips t
         LEFT JOIN trip_countries tc
             ON t.id = tc.trip_id
         LEFT JOIN countries c
             ON tc.country_id = c.id
         WHERE t.id = $1 AND t.user_id = $2
         GROUP BY t.id`,
        [tripId, userId]
    );

    return result.rows[0];
}


export async function updateTrip(
    userId,
    tripId,
    title,
    description,
    startDate,
    endDate,
    countryIds
) {
    const client = await db.connect();

    try {
        await client.query("BEGIN");

        const tripResult = await client.query(
            `UPDATE trips
             SET title = $1,
                 description = $2,
                 start_date = $3,
                 end_date = $4
             WHERE id = $5 AND user_id = $6
             RETURNING id, user_id, title, description, start_date, end_date, created_at`,
            [title, description, startDate, endDate, tripId, userId]
        );

        if (tripResult.rows.length === 0) {
            await client.query("ROLLBACK");
            return null;
        }

        const trip = tripResult.rows[0];

        await client.query(
            `DELETE FROM trip_countries
             WHERE trip_id = $1`,
            [tripId]
        );

        for (const countryId of countryIds) {
            await client.query(
                `INSERT INTO trip_countries (trip_id, country_id)
                 VALUES ($1, $2)`,
                [tripId, countryId]
            );

            await client.query(
                `INSERT INTO visited_countries
                    (user_id, country_id, visited_at)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (user_id, country_id) DO NOTHING`,
                [userId, countryId, startDate]
            );
        }

        await client.query("COMMIT");

        return trip;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}


export async function deleteTrip(userId, tripId) {
    const result = await db.query(
        `DELETE FROM trips
         WHERE id = $1 AND user_id = $2
         RETURNING id`,
        [tripId, userId]
    );

    return result.rows[0];
}