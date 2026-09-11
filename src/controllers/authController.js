import {
    createUser,
    loginUser,
    getUserById
} from "../services/authService.js";

import jwt from "jsonwebtoken";

export async function signup(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "Name, email and password are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error: "Password must be at least 6 characters"
            });
        }

        const user = await createUser(
            name.trim(),
            email.trim().toLowerCase(),
            password
        );

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        if (error.message === "EMAIL_EXISTS") {
            return res.status(409).json({
                error: "Email already registered"
            });
        }

        console.error(error);

        res.status(500).json({
            error: "Failed to create user"
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        const user = await loginUser(
            email.trim().toLowerCase(),
            password
        );

        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token,
            user
        });

    } catch (error) {
        if (error.message === "INVALID_CREDENTIALS") {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        console.error(error);

        res.status(500).json({
            error: "Login failed"
        });
    }
}

export async function getMe(req, res) {
    try {
        const user = await getUserById(req.userId);

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch user"
        });
    }
}