const API_KEY = "K6LYG2KKVGTLD8V3E37NGGNP6";

const today = new Date().toISOString().split("T")[0];

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowDate = tomorrow.toISOString().split("T")[0];

async function fetchData(location) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${today}/${tomorrowDate}?key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    console.log("Fetch attempt completed.");
  }
}

async function getWeather(event) {
  event.preventDefault();

  const hero = document.querySelector(".hero");
  const spinner = document.querySelector(".spinner");
  const report = document.querySelector(".report-container");
  hero.style.display = "none";
  report.style.display = "none";
  spinner.style.display = "block";
  const city = document.getElementById("cityInput").value.trim();
  try {
    const [data] = await Promise.all([
      fetchData(city),
      await new Promise((resolve) => setTimeout(resolve, 2000))
    ]);
    spinner.style.display = "none";
    if (!data) {
      hero.style.display = "flex";
      alert("Unable to fetch weather data.");
      return;
    }
    report.style.display = "flex";
    const weather = data.days[0];
    const tempCelsius = ((weather.temp - 32) * 5 / 9).toFixed(1);
    document.getElementById("city").textContent =
      data.resolvedAddress;
    document.getElementById("datetime").textContent =
      weather.datetime;
    document.getElementById("weather").textContent =
      weather.conditions;
    document.querySelector(".degree-heading").textContent =
      `${tempCelsius} °C`;
    document.getElementById("humidity").textContent =
      `${weather.humidity} %`;
    document.getElementById("windspeed").textContent =
      `${weather.windspeed} km/h`;
    document.getElementById("pressure").textContent =
      `${weather.pressure} hPa`;
    document.getElementById("visibility").textContent =
      `${weather.visibility} km`;
  } catch (error) {
    console.error(error);
    spinner.style.display = "none";
    hero.style.display = "flex";
  }
}

function showForm() {
  document.querySelector(".hero").style.display = "flex";
  document.querySelector(".report-container").style.display = "none";
}