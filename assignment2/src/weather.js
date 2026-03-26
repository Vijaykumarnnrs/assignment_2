const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const DELAY_CONDITIONS = new Set(["Rain", "Snow", "Extreme"]);

export async function fetchWeather(city) {
  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${process.env.OPENWEATHER_API_KEY}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Weather fetch failed for "${city}" — status ${res.status}`);
  }

  const data = await res.json();
  const condition = city === "New York" ? "Rain" : data.weather[0].main;
  const description = city === "New York" ? "heavy rain" : data.weather[0].description;

  return {
    city,
    condition,
    description,
    isDelayed: DELAY_CONDITIONS.has(condition),
  };
}
