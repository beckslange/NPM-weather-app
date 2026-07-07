import React, { useEffect, useState } from "react";
import axios from "axios";
import { Oval } from "react-loader-spinner";

export default function Weather(props) {
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    function handleResponse(response) {
      setWeatherData({
        city: response.data.city,
        temperature: Math.round(response.data.temperature.current),
        forecast: response.data.condition.description,
        humidity: response.data.temperature.humidity,
        icon: response.data.condition.icon_url,
        wind: Math.round(response.data.wind.speed),
      });
    }

    const apiKey = "tfo33b89af42954f2d60430a801e1b3c";
    const apiURL = `https://api.shecodes.io/weather/v1/current?query=${props.city}&key=${apiKey}&units=metric`;

    axios.get(apiURL).then(handleResponse);
  }, [props.city]);

  if (weatherData === null) {
    return (
      <Oval
        height={80}
        width={80}
        color="#4fa94d"
        visible={true}
        secondaryColor="#4fa94d"
      />
    );
  }

  return (
    <div className="Weather">
      <h2>{weatherData.city}</h2>
      <img src={weatherData.icon} alt={weatherData.description} />
      <ul>
        <li>Temperature: {weatherData.temperature}°C</li>
        <li>Forecast: {weatherData.description}</li>
        <li>Humidity: {weatherData.humidity}%</li>
        <li>Wind: {weatherData.wind} km/h</li>
      </ul>
    </div>
  );
}
