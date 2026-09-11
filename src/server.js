import express from "express";
import dotenv from "dotenv";
import countryRoutes from "./routes/countryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import visitedCountryRoutes from "./routes/visitedCountryRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use("/api/auth", authRoutes);
app.use("/api/visited-countries", visitedCountryRoutes);
app.use("/api/trips", tripRoutes);

app.set("view engine", "ejs");
app.set("views", "./views");

app.use("/api/countries", countryRoutes);

app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/signup", (req, res) => {
    res.render("signup");
});

app.get("/dashboard", (req, res) => {
    res.render("dashboard");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});