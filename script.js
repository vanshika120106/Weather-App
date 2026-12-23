
function getWeather() {

   const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)

        .then(response => response.json())

        .then(geoData => {

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error("City not found");
            }

            const latitude = geoData.results[0].latitude;
            const longitude = geoData.results[0].longitude;

            document.querySelector(".container h1").innerHTML =
                "Weather for " + geoData.results[0].name;

            const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,rain,cloud_cover,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min`;

            return fetch(url);

        })

        .then(response => response.json())

        .then(result => {

            const weather = result.current;

            const daily = result.daily;

            document.getElementById("temp").innerHTML =
                weather.temperature_2m + " °C";

            document.getElementById("max_temp").innerHTML =
                daily.temperature_2m_max[0] + " °C";

            document.getElementById("min_temp").innerHTML =
                daily.temperature_2m_min[0] + " °C";

            document.getElementById("cloud_pct").innerHTML =
                weather.cloud_cover + " %";

            document.getElementById("feels_like").innerHTML =
                weather.apparent_temperature + " °C";

            document.getElementById("humidity").innerHTML =
                weather.relative_humidity_2m + " %";

            document.getElementById("rainfall").innerHTML =
                weather.rain + " mm";

            document.getElementById("wind_speed").innerHTML =
                weather.wind_speed_10m + " km/h";

            document.getElementById("wind_degrees").innerHTML =
                weather.wind_direction_10m + "°";

        })

        .catch(error => console.error("Error:", error));
}



function getCityWeather(city, prefix) {

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)

        .then(response => response.json())

        .then(geoData => {

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error("City not found: " + city);
            }

            const latitude = geoData.results[0].latitude;
            const longitude = geoData.results[0].longitude;

            const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&current=apparent_temperature,relative_humidity_2m,cloud_cover`;

            return fetch(url);

        })

        .then(response => response.json())

        .then(result => {

            const current = result.current;
            const daily = result.daily;

            document.getElementById(prefix + "_cloud").innerHTML = current.cloud_cover + " %";

            document.getElementById(prefix + "_feels").innerHTML = current.apparent_temperature + " °C";

            document.getElementById(prefix + "_humidity").innerHTML = current.relative_humidity_2m + " %";

            document.getElementById(prefix + "_max").innerHTML = daily.temperature_2m_max[0] + " °C";

            document.getElementById(prefix + "_min").innerHTML = daily.temperature_2m_min[0] + " °C";

            document.getElementById(prefix + "_sunrise").innerHTML = daily.sunrise[0];

            document.getElementById(prefix + "_sunset").innerHTML = daily.sunset[0];

        })

        .catch(error => console.error("Error fetching " + city + ":", error));
}


// Fetch weather for all cities when page loads

getCityWeather("Shanghai", "sh");
getCityWeather("Boston", "bo");
getCityWeather("Lucknow", "lu");
getCityWeather("Kolkata", "ko");
getCityWeather("Ahmedabad", "ah");

// Load Delhi weather automatically when website opens
window.onload = function () {

    document.getElementById("cityInput").value = "Delhi";

    getWeather();

};
