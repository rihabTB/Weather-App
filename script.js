const apiKey = "fe10093125da077a8edefa414a2bc172"; 
const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");

getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  } else {
    alert("Please enter a city name.");
  }
});

async function getWeather(city) {
  const locationEl = document.getElementById("location");
  const tempEl = document.getElementById("temperature");
  const descEl = document.getElementById("description");

  locationEl.textContent = "Loading...";
  tempEl.textContent = "";
  descEl.textContent = "";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    locationEl.textContent = `${data.name}, ${data.sys.country}`;
    tempEl.textContent = `Temperature: ${data.main.temp}°C`;
    descEl.textContent = `Weather: ${data.weather[0].description}`;
  } catch (error) {
    locationEl.textContent = "Error";
    tempEl.textContent = "";
    descEl.textContent = error.message;
  }
}