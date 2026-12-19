
const apiKey = "fc80affe121e4a94adb193247261712";
async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const weatherResult = document.getElementById("weatherResult");

    loading.textContent = "";
    error.textContent = "";
    weatherResult.innerHTML = "";

    if (city === "") {
        error.textContent = "Please enter a city name.";
        return;
    }

try {
    loading.textContent = "Fetching weather data...";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("City not found or API request failed.");
    }

    const data = await response.json();
    await new Promise(resolve => setTimeout(resolve, 1000));

    weatherResult.innerHTML = `
        <h2>${data.location.name}</h2>

        <p class="temperature">
            ${data.current.temp_c} °C
        </p>

        <p class="condition">
            ${data.current.condition.text}
        </p>

        <div class="weather-details">

            <div class="detail">
                
                <p>Humidity</p>
                <strong>${data.current.humidity}%</strong>
            </div>

            <div class="detail">
               
                <p>Wind Speed</p>
                <strong>${data.current.wind_kph} km/h</strong>
            </div>

        </div>
    `;

} catch (err) {
    error.textContent = err.message;
} 
finally {
    loading.textContent = "";
}

}
