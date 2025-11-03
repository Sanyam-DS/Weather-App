//API KEY SHOULD BE PLACED BY YOU.
const apiKey = "YOUR_API_KEY";
const searchBtn = document.getElementById("search");
const cityInput = document.getElementById("city")
const result = document.getElementById("weather-result");

searchBtn.addEventListener("click", ()=>{
    const city = cityInput.value.trim();
    if(city===""){
        result.innerHTML="<p> Please Enter the City name </p>";
        return;
    }
    getweather(city);
});

async function getweather(city){
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();

    console.log(data); // 🔹 Add this line to see full API response

    if (data.cod === "404") {
      result.innerHTML = "<p>❌ City not found</p>";
      return;
    }
    if (data.cod === 401) {
      result.innerHTML = "<p>❌ Invalid API Key</p>";
      return;
    }

    result.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temperature: ${data.main.temp}°C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
    } catch (error) {
    result.innerHTML = "<p>⚠️ Something went wrong. Try again!</p>";
    console.error(error);    
    }
}