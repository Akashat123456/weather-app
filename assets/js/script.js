document.getElementById("searchBtn").addEventListener("click", function () {
    let city = document.getElementById("cityInput").value.trim();
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "575cb9d092df8bbbdb2a70893b21455c";

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                alert("City not found!");
                return;
            }

            displayWeather(data);
            handleAlerts(data);
        });
});

function displayWeather(data) {
    document.getElementById("weatherCard").style.display = "block";

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = `Temperature: ${data.main.temp}°C`;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;

    const icon = data.weather[0].main;

    let iconPath = "assets/images/default.png";

    if (icon === "Clear") iconPath = "assets/images/sunny.jpeg";
    else if (icon === "Clouds") iconPath = "assets/images/cloudy.jpeg";
    else if (icon === "Rain") iconPath = "assets/images/rain.png";
    else if (icon === "Thunderstorm") iconPath = "assets/images/storm.png";

    document.getElementById("weatherIcon").src = iconPath;
}

function handleAlerts(data) {
    const alertBox = document.getElementById("alertBox");
    const alertMsg = document.getElementById("alertMsg");

    let condition = data.weather[0].main;

    alertBox.style.display = "block";

    if (condition === "Thunderstorm") {
        alertBox.className = "alert-box alert-danger";
        alertMsg.innerText = "⚠️ Storm Alert! Stay indoors.";
    } 
    else if (condition === "Rain") {
        alertBox.className = "alert-box alert-warning";
        alertMsg.innerText = "🌧️ Heavy Rain! Drive safely.";
    }
    else {
        alertBox.className = "alert-box alert-safe";
        alertMsg.innerText = "✔️ Weather is normal. No alerts.";
    }
}
