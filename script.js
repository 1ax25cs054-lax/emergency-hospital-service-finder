
let userLatitude = null;
let userLongitude = null;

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

            const results = document.getElementById("results");

            results.innerHTML = `
                <p>Your location is available.</p>
                <a href="https://www.google.com/maps/search/hospitals/@${userLatitude},${userLongitude},14z"
                   target="_blank" rel="noopener">
                   View nearby hospitals on Google Maps
                </a>
            `;
        },
        function(error) {
            locationText.textContent =
                "Unable to get location. Please allow location permission.";
        }
    );
}

function searchHospital() {
    const searchInput =
        document.getElementById("searchInput").value.trim();

    const results = document.getElementById("results");

    if (searchInput === "") {
        results.textContent =
            "Please enter a hospital or location.";
        return;
    }

    const searchQuery =
        encodeURIComponent(searchInput + " hospitals");

    const mapLink =
        "https://www.google.com/maps/search/" + searchQuery;

    results.innerHTML = `
        <p>Search for: ${searchInput}</p>
        <a href="${mapLink}"
           target="_blank" rel="noopener">
           View hospital search results on Google Maps
        </a>
    `;
}
