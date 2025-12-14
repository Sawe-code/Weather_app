import Search from "../components/Search";
import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";

const Weather = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const fetchWeatherData = async (param) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?&q=${param}&appid=${API_KEY}`
      );
      const data = await response.json();
      console.log(data);
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch weather data");
      } else {
        setWeatherData(data);
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      setError(error.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };
  const handleSearch = () => {
    if (!search) {
      return;
    }
    fetchWeatherData(search);
    setSearch("");
  };

  const getCurrentDate = () => {
    const date = new Date();
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  useEffect(() => {
    fetchWeatherData("Nairobi");
  }, []);
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-md">
        <Search
          searchTerm={search}
          setSearchTerm={setSearch}
          handleSearch={handleSearch}
        />
        <div className="mt-6">
          {loading && (
            <p className="text-lg font-medium text-green-700 animate-pulse">
              <Spinner />
            </p>
          )}
          {error && (
            <p className='className="bg-red-100 text-red-700 px-4 py-2 rounded-lg shadow'>
              Error: {error}
            </p>
          )}
          {weatherData && (
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600" />
              <div className="relative z-10 p-8 text-white text-center">
                <h2 className="text-3xl font-bold tracking-wide">
                  {weatherData.name}
                  <span className="text-green-100">
                    , {weatherData.sys.country}
                  </span>
                </h2>
                <p className="text-green-100 mt-1">{getCurrentDate()}</p>
                <div className="mt-8">
                  <p className="text-7xl font-extrabold drop-shadow">
                    {Math.round(weatherData.main.temp)}°
                  </p>
                  <p className="capitalize text-green-100 mt-2 text-lg">
                    {weatherData.weather[0].description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-10">
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
                    <p className="text-sm text-green-100">Wind</p>
                    <p className="font-semibold">
                      {weatherData.wind.speed} m/s
                    </p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
                    <p className="text-sm text-green-100">Humidity</p>
                    <p className="font-semibold">
                      {weatherData.main.humidity}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Weather;
