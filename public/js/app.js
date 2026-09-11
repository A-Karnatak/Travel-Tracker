const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const token = localStorage.getItem("token");

// =========================
// Login
// =========================

if (loginForm) {


loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {

            document.getElementById("errorMessage").textContent =
                data.error;

            return;
        }

        localStorage.setItem("token", data.token);

        window.location.href = "/dashboard";

    } catch (error) {

        console.error(error);

        document.getElementById("errorMessage").textContent =
            "Something went wrong";

    }

});


}

// =========================
// Signup
// =========================

if (signupForm) {


signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("/api/auth/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {

            document.getElementById("errorMessage").textContent =
                data.error;

            return;
        }

        alert("Account created successfully!");

        window.location.href = "/login";

    } catch (error) {

        console.error(error);

        document.getElementById("errorMessage").textContent =
            "Something went wrong";

    }

});


}

// =========================
// Dashboard
// =========================

async function loadDashboard() {


if (!token) {

    window.location.href = "/login";

    return;
}

try {

    const response = await fetch("/api/auth/me", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

    if (!response.ok) {

        localStorage.removeItem("token");

        window.location.href = "/login";

        return;
    }

    const user = await response.json();

    document.getElementById("welcomeMessage").textContent =
        `Welcome, ${user.name}!`;

    await loadVisitedCountries();

    await loadTrips();

} catch (error) {

    console.error(error);

}


}

// =========================
// Visited Countries
// =========================

async function loadVisitedCountries() {


try {

    const response = await fetch(
        "/api/visited-countries",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const countries = await response.json();

    if (!response.ok) {

        console.error(countries.error);

        return;
    }

    displayVisitedCountries(countries);

    updateStatistics(countries);

    await initializeWorldMap(countries);

    return countries;

} catch (error) {

    console.error(error);

}


}

function displayVisitedCountries(countries) {


const container =
    document.getElementById("visitedCountries");

if (countries.length === 0) {

    container.innerHTML =
        "<p>You haven't added any countries yet.</p>";

    return;
}

container.innerHTML = countries.map(country => {

    return `
        <div class="country-item">

            <div>

                <strong>
                    ${country.country_name}
                </strong>

                <span>
                    (${country.country_code})
                </span>

                <small>
                    ${country.continent}
                </small>

            </div>

            <button
                onclick="removeVisitedCountry(${country.country_id})"
            >
                Remove
            </button>

        </div>
    `;

}).join("");


}

// =========================
// Statistics
// =========================

function updateStatistics(countries) {


const countryCount = countries.length;

const continents = new Set(
    countries.map(country => country.continent)
);

const continentCount = continents.size;

const worldPercentage =
    ((countryCount / 195) * 100).toFixed(1);

document.getElementById("countryCount").textContent =
    countryCount;

document.getElementById("continentCount").textContent =
    continentCount;

document.getElementById("worldPercentage").textContent =
    `${worldPercentage}%`;


}

// =========================
// Remove Visited Country
// =========================

async function removeVisitedCountry(countryId) {


try {

    const response = await fetch(
        `/api/visited-countries/${countryId}`,
        {
            method: "DELETE",

            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {

        alert(data.error);

        return;
    }

    await loadVisitedCountries();

} catch (error) {

    console.error(error);

    alert("Failed to remove country");

}


}

// =========================
// Country Search
// =========================

document
.getElementById("searchCountryBtn")
?.addEventListener("click", searchCountries);

async function searchCountries() {


const input =
    document.getElementById("countrySearch");

const name = input.value.trim();

if (!name) {
    return;
}

try {

    const response = await fetch(
        `/api/countries/search?name=${encodeURIComponent(name)}`
    );

    const countries = await response.json();

    const container =
        document.getElementById("searchResults");

    if (countries.length === 0) {

        container.innerHTML =
            "<p>No countries found.</p>";

        return;
    }

    container.innerHTML = countries.map(country => {

        return `
            <div class="search-result">

                <span>
                    ${country.country_name}
                    (${country.country_code})
                </span>

                <button
                    onclick="addVisitedCountry(${country.id})"
                >
                    Add
                </button>

            </div>
        `;

    }).join("");

} catch (error) {

    console.error(error);

}


}

// =========================
// Add Visited Country
// =========================

async function addVisitedCountry(countryId) {

try {

    const response = await fetch(
        "/api/visited-countries",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                countryId
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {

        alert(data.error);

        return;
    }

    document.getElementById("searchResults").innerHTML = "";

    document.getElementById("countrySearch").value = "";

    await loadVisitedCountries();

} catch (error) {

    console.error(error);

    alert("Failed to add country");

}

}

// =========================
// Trips
// =========================

async function loadTrips() {


try {

    const response = await fetch(
        "/api/trips",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const trips = await response.json();

    if (!response.ok) {

        console.error(trips.error);

        return;
    }

    displayTrips(trips);

} catch (error) {

    console.error(error);

}


}

function displayTrips(trips) {


const container =
    document.getElementById("tripsContainer");

if (trips.length === 0) {

    container.innerHTML =
        "<p>No trips yet. Create your first trip!</p>";

    return;
}

container.innerHTML = trips.map(trip => {

    const countries = trip.countries
        .map(country => country.country_name)
        .join(", ");

    return `
        <div class="trip-card">

            <div class="trip-card-content">

                <h3>
                    ${trip.title}
                </h3>

                <p>
                    ${trip.description || "No description"}
                </p>

                <p>
                    📅 ${trip.start_date}
                    → ${trip.end_date}
                </p>

                <p>
                    🌍 ${countries}
                </p>

            </div>

            <div class="trip-actions">

                <button
                    onclick="editTrip(${trip.id})"
                >
                    Edit
                </button>

                <button
                    onclick="removeTrip(${trip.id})"
                >
                    Delete
                </button>

            </div>

        </div>
    `;

}).join("");


}

// =========================
// Trip Modal
// =========================

let editingTripId = null;

let selectedTripCountries = [];

document
.getElementById("newTripBtn")
?.addEventListener("click", () => {


    editingTripId = null;

    document.getElementById("tripModalTitle").textContent =
        "Create New Trip";

    document.getElementById("tripForm").reset();

    selectedTripCountries = [];

    renderSelectedTripCountries();

    document
        .getElementById("tripModal")
        .classList.remove("hidden");

});


document
.getElementById("closeTripModal")
?.addEventListener("click", () => {


    document
        .getElementById("tripModal")
        .classList.add("hidden");

});


// =========================
// Trip Country Search
// =========================

document
.getElementById("tripCountrySearch")
?.addEventListener("input", searchTripCountries);

async function searchTripCountries() {


const input =
    document.getElementById("tripCountrySearch");

const name = input.value.trim();

if (!name) {

    document.getElementById(
        "tripCountryResults"
    ).innerHTML = "";

    return;
}

try {

    const response = await fetch(
        `/api/countries/search?name=${encodeURIComponent(name)}`
    );

    const countries = await response.json();

    const container =
        document.getElementById("tripCountryResults");

    container.innerHTML = countries.map(country => {

        return `
            <div class="trip-country-result">

                <span>
                    ${country.country_name}
                </span>

                <button
                    type="button"
                    onclick='selectTripCountry(${JSON.stringify(country)})'
                >
                    Add
                </button>

            </div>
        `;

    }).join("");

} catch (error) {

    console.error(error);

}


}

function selectTripCountry(country) {


const alreadySelected =
    selectedTripCountries.some(
        item => item.id === country.id
    );

if (alreadySelected) {
    return;
}

selectedTripCountries.push(country);

renderSelectedTripCountries();

document.getElementById(
    "tripCountrySearch"
).value = "";

document.getElementById(
    "tripCountryResults"
).innerHTML = "";


}

function renderSelectedTripCountries() {


const container =
    document.getElementById(
        "selectedTripCountries"
    );

container.innerHTML =
    selectedTripCountries.map(country => {

        return `
            <div class="selected-country">

                <span>
                    ${country.country_name}
                </span>

                <button
                    type="button"
                    onclick="removeTripCountry(${country.id})"
                >
                    ✕
                </button>

            </div>
        `;

    }).join("");


}

function removeTripCountry(countryId) {

selectedTripCountries =
    selectedTripCountries.filter(
        country => country.id !== countryId
    );

renderSelectedTripCountries();


}

// =========================
// Save Trip
// =========================

document
.getElementById("tripForm")
?.addEventListener("submit", saveTrip);

async function saveTrip(event) {


event.preventDefault();

const title =
    document.getElementById("tripTitle").value.trim();

const description =
    document.getElementById("tripDescription").value.trim();

const startDate =
    document.getElementById("tripStartDate").value;

const endDate =
    document.getElementById("tripEndDate").value;

const countryIds =
    selectedTripCountries.map(
        country => country.id
    );


if (countryIds.length === 0) {

    alert("Please select at least one country");

    return;
}


const tripData = {
    title,
    description,
    startDate,
    endDate,
    countryIds
};


const url = editingTripId
    ? `/api/trips/${editingTripId}`
    : "/api/trips";

const method = editingTripId
    ? "PUT"
    : "POST";


try {

    const response = await fetch(
        url,
        {
            method,

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(tripData)
        }
    );


    const data = await response.json();


    if (!response.ok) {

        alert(data.error);

        return;
    }


    document
        .getElementById("tripModal")
        .classList.add("hidden");


    await loadTrips();

    await loadVisitedCountries();


} catch (error) {

    console.error(error);

    alert("Failed to save trip");

}


}

// =========================
// Edit Trip
// =========================

async function editTrip(tripId) {


try {

    const response = await fetch(
        `/api/trips/${tripId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const trip = await response.json();

    if (!response.ok) {

        alert(trip.error);

        return;
    }


    editingTripId = tripId;


    document.getElementById(
        "tripModalTitle"
    ).textContent = "Edit Trip";


    document.getElementById(
        "tripTitle"
    ).value = trip.title;


    document.getElementById(
        "tripDescription"
    ).value = trip.description || "";


    document.getElementById(
        "tripStartDate"
    ).value = trip.start_date;


    document.getElementById(
        "tripEndDate"
    ).value = trip.end_date;


    selectedTripCountries =
        trip.countries.map(country => ({

            id: country.id,

            country_name:
                country.country_name,

            country_code:
                country.country_code,

            continent:
                country.continent

        }));


    renderSelectedTripCountries();


    document
        .getElementById("tripModal")
        .classList.remove("hidden");


} catch (error) {

    console.error(error);

    alert("Failed to load trip");

}


}

// =========================
// Delete Trip
// =========================

async function removeTrip(tripId) {


const confirmed =
    confirm(
        "Are you sure you want to delete this trip?"
    );

if (!confirmed) {
    return;
}


try {

    const response = await fetch(
        `/api/trips/${tripId}`,
        {
            method: "DELETE",

            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );


    const data = await response.json();


    if (!response.ok) {

        alert(data.error);

        return;
    }


    await loadTrips();


} catch (error) {

    console.error(error);

    alert("Failed to delete trip");

}


}

// =========================
// World Map
// =========================

let worldMap = null;

let worldMapLayer = null;

async function initializeWorldMap(countries) {
    const mapContainer = document.getElementById("worldMap");

    if (!mapContainer) {
        return;
    }

    // Create the map only once
    if (!worldMap) {
        worldMap = L.map("worldMap").setView([20, 0], 2);

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap contributors"
            }
        ).addTo(worldMap);
    }

    // Remove previous country layer
    if (worldMapLayer) {
        worldMap.removeLayer(worldMapLayer);
    }

    // Country codes from our database
    const visitedCodes = new Set(
        countries.map(country =>
            String(country.country_code)
                .trim()
                .toUpperCase()
        )
    );

    console.log("Visited country codes:", [...visitedCodes]);

    try {
        const response = await fetch(
            "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson"
        );

        const geoJson = await response.json();

        worldMapLayer = L.geoJSON(geoJson, {

            style: function(feature) {

    const code = String(
        feature.properties["ISO3166-1-Alpha-2"] ||
        feature.properties.ISO_A2 ||
        feature.properties.iso_a2 ||
        ""
    )
        .trim()
        .toUpperCase();

    const countryName = String(
        feature.properties.ADMIN ||
        feature.properties.name ||
        feature.properties.NAME ||
        ""
    )
        .trim()
        .toLowerCase();

    // Match by country code OR country name
    const isVisited =
        visitedCodes.has(code) ||
        countries.some(country =>
            country.country_name.trim().toLowerCase() === countryName
        );

    if (isVisited) {
        return {
            fillColor: "#4caf50",
            fillOpacity: 0.75,
            color: "#ffffff",
            weight: 1
        };
    }

    return {
        fillColor: "#dddddd",
        fillOpacity: 0.35,
        color: "#ffffff",
        weight: 1
    };
},

            onEachFeature: function(feature, layer) {

                const countryName =
                    feature.properties.ADMIN ||
                    feature.properties.name ||
                    feature.properties["NAME"];

                layer.bindTooltip(countryName);

                // Debugging
                const code =
                    feature.properties["ISO3166-1-Alpha-2"] ||
                    feature.properties.ISO_A2 ||
                    feature.properties.iso_a2;

                if (visitedCodes.has(
                    String(code).trim().toUpperCase()
                )) {
                    console.log(
                        "Highlighting:",
                        countryName,
                        code
                    );
                }
            }

        }).addTo(worldMap);

    } catch (error) {
        console.error("Failed to load world map:", error);
    }
}

// =========================
// Logout
// =========================

document
.getElementById("logoutBtn")
?.addEventListener("click", () => {


    localStorage.removeItem("token");

    window.location.href = "/login";

});


// =========================
// Start Dashboard
// =========================

if (
document.getElementById("welcomeMessage")
) {


loadDashboard();

}
