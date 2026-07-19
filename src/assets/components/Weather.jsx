import React, { useState } from "react";
import searchIcon from "../images/search.png";
import weatherCloud from "../images/cloudy-1.png";
import humidity from "../images/humidity.png";
import windSpeed from "../images/wind.png";
import { useEffect } from "react";

// f3dfbcaf7537b0ea6f9f9cbf3888880e

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("");
  const APIKey = "f3dfbcaf7537b0ea6f9f9cbf3888880e";
  const allIcons = {
    weatherCloud: weatherCloud,
    humidity: humidity,
    windSpeed: windSpeed,
  };
  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const searchCity = () => {
    if (city.trim() !== "") {
      fetchWeather(city);
      setCity("");
    }
  };

  const fetchWeather = async (city) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      // console.log(data);
      setWeatherData(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };
  // useefeect
  useEffect(() => {
    fetchWeather("jessadi");
  }, []);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-blue-200 w-full">
      <div className=" w-full  p-4 bg-blue-100 rounded-lg shadow-md sm:max-w-sm  md:max-w-md  lg:max-w-lg sm:p-5 md:p-6 lg:p-8 max-w-xs">
        <h1 className="text-center text-2xl font-bold">Weather App</h1>
        <div className="flex justify-between items-center border border-gray-300 rounded-lg p-2 mt-4 bg-white ">
          <input
            className="border-0  outline-0 w-80"
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={handleInputChange}
          />
          <img
            onClick={() => searchCity()}
            className="h-6 w-6 cursor-pointer"
            src={searchIcon}
            alt="Search"
          />
        </div>
        <div className="flex flex-col items-center text-center mt-2">
          <img
            className="h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-14 lg:w-14"
            src={allIcons.weatherCloud}
            alt=""
          />
          <p>{weatherData?.main.temp}°C</p>
          <p>{weatherData?.weather[0]?.description}</p>
          <p>{weatherData?.name}</p>
        </div>
        <div className="flex justify-between items-center mt-4 h-20 m-2">
          <img
            className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 lg:h-10 lg:w-10"
            src={allIcons.humidity}
            alt=""
          />
          <p>{weatherData?.main.humidity}%</p>
          <p>humidity</p>

          <img
            className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 lg:h-10 lg:w-10"
            src={allIcons.windSpeed}
            alt=""
          />
          <p>{weatherData?.wind.speed} km/h</p>
          <p>wind speed</p>
        </div>
      </div>
    </div>
  );
};

export default Weather;
