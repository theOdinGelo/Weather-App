import './style/main.css';

const API_KEY = process.env.WEATHER_API_KEY;
const location = 'Manila, PH';
const unitGroup = 'metric';

fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=${API_KEY}&contentType=json`)

.then(response => {
    if (!response.ok) {
      throw new Error("Weather API request failed");
    }
    return response.json();
  })
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error("Error fetching weather:", error);
  });
