async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "f8b5615fbf1cca6997951be794033583"; // Replace with your OpenWeatherMap API key
  const weatherDiv = document.getElementById("weatherResult");

  if (!city) {
    weatherDiv.innerHTML = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    
    const data = await response.json();
    const { name } = data;
    const { temp, humidity } = data.main;
    const { speed } = data.wind;
    const { description, icon } = data.weather[0];

    weatherDiv.innerHTML = `
      <h2>Weather in ${name}</h2>
      <img src="http://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
      <p><strong>${description.toUpperCase()}</strong></p>
      <p>Temperature: ${temp} °C</p>
      <p>Humidity: ${humidity}%</p>
      <p>Wind Speed: ${speed} m/s</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `Error: ${error.message}`;
  }
}
