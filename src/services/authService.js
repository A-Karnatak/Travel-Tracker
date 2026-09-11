import db from "../config/db.js";
import bcrypt from "bcrypt";

export async function createUser(name, email, password) {
    const existingUser = await db.query(
        "SELECT id FROM users WHERE email = $1",
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new Error("EMAIL_EXISTS");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await db.query(
        `INSERT INTO users (name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, passwordHash]
    );

    return result.rows[0];
}

export async function loginUser(email, password) {
    const result = await db.query(
        `SELECT id, name, email, password_hash
         FROM users
         WHERE email = $1`,
        [email]
    );

    if (result.rows.length === 0) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const user = result.rows[0];

    const passwordMatch = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatch) {
        throw new Error("INVALID_CREDENTIALS");
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email
    };
}

export async function getUserById(userId) {
    const result = await db.query(
        `SELECT id, name, email, created_at
         FROM users
         WHERE id = $1`,
        [userId]
    );

    return result.rows[0];
}