
let userLatitude = null;
let userLongitude = null;

// GET USER LOCATION
function getLocation() {
    const locationText = document.getElementById("location");

    if (!navigator.geolocation) {
        locationText.textContent =
            "Location is not supported by your browser.";
        return;
    }

    locationText.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {
            userLatitude = position.coords.latitude;
            userLongitude = position.coords.longitude;

            locationText.textContent =
                "Location detected successfully!";

            showMapLink(
                "hospitals",
                "Nearby hospitals"
            );
        },
        function(error) {
            locationText.textContent =
                "Unable to get location. Please allow location permission.";
        }
    );
}

// DISPLAY GOOGLE MAPS LINK
function showMapLink(category, message) {
    const results = document.getElementById("results");

    let query = category;

    if (userLatitude !== null && userLongitude !== null) {
        query += " near " + userLatitude + "," + userLongitude;
    }

    const mapLink =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(query);

    results.textContent = "";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    const link = document.createElement("a");
    link.href = mapLink;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "View on Google Maps";

    results.appendChild(paragraph);
    results.appendChild(link);
}

// HOSPITAL SEARCH
function searchHospital() {
    const searchInput =
        document.getElementById("searchInput").value.trim();

    const results = document.getElementById("results");

    if (searchInput === "") {
        results.textContent =
            "Please enter a hospital or location.";
        return;
    }

    let query = searchInput + " hospitals";

    if (userLatitude !== null && userLongitude !== null) {
        query += " near " + userLatitude + "," + userLongitude;
    }

    showMapLink(query, "Hospital search results:");
}

// CLICKABLE EMERGENCY SERVICE CARDS
document.querySelectorAll(".service-card").forEach(function(card) {

    card.style.cursor = "pointer";

    card.addEventListener("click", function() {

        const heading = card.querySelector("h3").textContent;

        if (heading.includes("Hospitals")) {
            showMapLink("hospitals", "Nearby hospitals:");
        }

        else if (heading.includes("Ambulance")) {
            showMapLink("ambulance services", "Ambulance services:");
        }

        else if (heading.includes("Medical")) {
            showMapLink("medical stores", "Nearby medical stores:");
        }

    });

}
);

