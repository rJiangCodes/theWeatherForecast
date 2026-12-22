// TODO: Step 1 - Create a mapping of each New York city (Queens, Manhattan, Buffalo, Albany, Syracuse) to its latitude and longitude coordinates.
// TODO: Step 2 - Select the HTML elements you need using document.getElementById() (city-select, city-name, temperature, condition, wind, humidity, status-message).
// TODO: Step 3 - Choose a weather API (for example, Open-Meteo, which is free and needs no API key) and confirm the request URL parameters for temperature in Fahrenheit and wind speed in mph.
// TODO: Step 4 - Write an async function fetchWeather(city) that looks up the selected city's coordinates and calls fetch() to request live weather data.
// TODO: Step 5 - Update #status-message to show a loading message before the fetch request starts.
// TODO: Step 6 - Check response.ok after fetch() completes, and wrap the request in try/catch to show a friendly error message in #status-message if something fails.
// TODO: Step 7 - Parse the JSON response with response.json() and extract the temperature, wind speed, humidity, and weather condition code.
// TODO: Step 8 - Convert the API's weather code (if applicable) into a readable description such as "Clear", "Partly Cloudy", or "Rain".
// TODO: Step 9 - Write a helper function updateWeatherCard(city, weatherData) that sets the textContent of #city-name, #temperature, #condition, #wind, and #humidity.
// TODO: Step 10 - Update #status-message with a success note (for example, the time the forecast was last updated).
// TODO: Step 11 - Add a "change" event listener to #city-select so choosing a new city calls fetchWeather() with the selected city value.
// TODO: Step 12 - Call fetchWeather() once when the page loads so live data replaces the placeholder values for the default selected city.

console.log("Testing message");

// Function that stores the URL for the weather API request in a string
async function getWeather() {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=40.7282&longitude=-73.7949&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto';

    // Fetch the weather data from the API 
    const response = await fetch(url);
    // Converts the response to JSON format (JavaScript Object Notation)
    const data = await response.json();
    console.log(data);
}

getWeather();