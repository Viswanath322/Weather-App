import React, { useState } from 'react'
import Input from './components/input'
import Cards from './components/cards'
import Button from './components/button'
import { Sun, CloudRain, Snowflake } from 'lucide-react'
import { motion } from "framer-motion";

const API_KEY = 'f2ce692c7ff848a590360417252409'

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
      setForecast(data.forecast.forecastday); // 3-day forecast
    } catch (err) {
      setError(err.message || "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    if (!condition) return <Sun className="text-yellow-400" size={48} />;
    const text = condition.toLowerCase();
    if (text.includes("rain"))
      return <CloudRain className="text-blue-500" size={48} />;
    if (text.includes("snow"))
      return <Snowflake className="text-cyan-400" size={48} />;
    return <Sun className="text-yellow-400" size={48} />;
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-6"
      initial={{ backgroundPosition: "0% 50%" }}
      animate={{ backgroundPosition: "100% 50%" }}
      transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      style={{
        background: "linear-gradient(135deg, #a8edea, #fed6e3, #fbc2eb, #a6c1ee)",
        backgroundSize: "400% 400%",
      }}
    >
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-4xl bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8"
      >
        <h1 className="text-3xl font-extrabold text-center mb-6 text-sky-700">
          ☁️ Weather Now
        </h1>

        {/* Search bar */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <Input
            placeholder="Enter city..."
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="w-full max-w-md"
          />
          <Button onClick={fetchWeather} className="w-32">
            Search
          </Button>
        </div>

        {/* Loading & Error */}
        {loading && (
          <p className="text-center text-sky-600 font-medium animate-pulse">
            Fetching weather...
          </p>
        )}
        {error && <p className="text-center text-red-600">{error}</p>}

        {/* Weather Card */}
        {weather && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Cards className="bg-gradient-to-br from-sky-50 to-white mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-sky-700">
                    {weather.location.name}, {weather.location.country}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {weather.location.localtime}
                  </p>
                </div>
                <div className="p-3 bg-sky-100 rounded-full shadow-inner">
                  {getWeatherIcon(weather.current.condition.text)}
                </div>
              </div>

              {/* Temperature card */}
              <motion.div
                className="mt-6 grid grid-cols-2 gap-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div className="bg-gradient-to-br from-sky-200 to-sky-100 p-4 rounded-2xl shadow-md hover:scale-105 transition-transform">
                  <h3 className="text-lg font-semibold text-sky-700">
                    Temperature
                  </h3>
                  <p className="text-3xl font-bold">
                    {weather.current.temp_c}°C
                  </p>
                  <p className="text-sm text-gray-600">
                    Feels like {weather.current.feelslike_c}°C
                  </p>
                </div>

                <div className="bg-gradient-to-br from-indigo-200 to-indigo-100 p-4 rounded-2xl shadow-md hover:scale-105 transition-transform">
                  <h3 className="text-lg font-semibold text-indigo-700">
                    Condition
                  </h3>
                  <p className="text-xl font-medium">
                    {weather.current.condition.text}
                  </p>
                  <p className="text-sm text-gray-600">
                    Humidity: {weather.current.humidity}%
                  </p>
                </div>
              </motion.div>

              {/* Extra info */}
              <motion.div
                className="mt-6 grid grid-cols-2 gap-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="p-4 bg-gradient-to-br from-purple-200 to-purple-100 rounded-2xl shadow-md hover:scale-105 transition-transform">
                  <h3 className="text-sm font-semibold">Wind</h3>
                  <p className="text-xl">{weather.current.wind_kph} kph</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-pink-200 to-pink-100 rounded-2xl shadow-md hover:scale-105 transition-transform">
                  <h3 className="text-sm font-semibold">Pressure</h3>
                  <p className="text-xl">{weather.current.pressure_mb} mb</p>
                </div>
              </motion.div>
            </Cards>

            {/* 3-Day Forecast */}
            {forecast.length > 0 && (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                {forecast.map((day, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-green-200 to-green-100 p-4 rounded-2xl shadow-md hover:scale-105 transition-transform text-center"
                  >
                    <h3 className="font-semibold text-sky-700">{day.date}</h3>
                    <div className="flex justify-center items-center mt-2 mb-2">
                      {getWeatherIcon(day.day.condition.text)}
                    </div>
                    <p className="font-bold">{day.day.avgtemp_c}°C</p>
                    <p className="text-sm text-gray-600">{day.day.condition.text}</p>
                    <p className="text-sm text-gray-600">Humidity: {day.day.avghumidity}%</p>
                    <p className="text-sm text-gray-600">Max: {day.day.maxtemp_c}°C | Min: {day.day.mintemp_c}°C</p>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default WeatherApp;
