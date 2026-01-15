

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "❌ Please enter a city name";
        return;
    }

    try {
        
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

       
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
        );
        const weatherData = await weatherRes.json();

        
        result.innerHTML = `
            <h3>📍 ${name}, ${country}</h3>
            <p>🌡 Temperature: ${weatherData.current.temperature_2m} °C</p>
            <p>💨 Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
        `;

    } catch (error) {
        result.innerHTML = "⚠️ City not found or API error";
    }
}
