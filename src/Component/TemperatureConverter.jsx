import React, { useState } from "react";

function TemperatureConverter() {
  const [temperature, setTemperature] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");

  const convertTemperature = () => {
    if (temperature === "") {
      setResult("Please enter a temperature.");
      return;
    }

    const value = Number(temperature);

    if (unit === "C") {
      const fahrenheit = (value * 9) / 5 + 32;

      setResult(
        `${value}°C = ${fahrenheit.toFixed(2)}°F`
      );
    } else {
      const celsius = ((value - 32) * 5) / 9;

      setResult(
        `${value}°F = ${celsius.toFixed(2)}°C`
      );
    }
  };

  const clearConverter = () => {
    setTemperature("");
    setUnit("C");
    setResult("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 flex items-center justify-center p-6">

      <div className="w-full max-w-md rounded-3xl bg-white/95 p-8 shadow-2xl">

        {/* Heading */}
        <div className="text-center mb-8">
          {/* <div className="text-5xl mb-3"></div> */}

          <h1 className="text-3xl font-extrabold text-gray-800">
            Temperature Converter
          </h1>

          <p className="text-gray-500 mt-2">
            Convert Celsius ↔ Fahrenheit
          </p>
        </div>

        {/* Temperature Input */}
        <label className="mb-2 block text-sm font-bold text-gray-700">
          Enter Temperature
        </label>

        <input
          type="number"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          placeholder="Enter temperature..."
          className="mb-5 w-full rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-lg outline-none transition focus:border-blue-500 focus:bg-white"
        />

        {/* Unit Selection */}
        <label className="mb-2 block text-sm font-bold text-gray-700">
          Select Unit
        </label>

        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="mb-6 w-full rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-lg outline-none focus:border-blue-500"
        >
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
        </select>

        {/* Buttons */}
        <div className="flex gap-4">

          <button
            onClick={convertTemperature}
            className="flex-1 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg transition hover:bg-blue-700 hover:scale-105 active:scale-95"
          >
            Convert
          </button>

          <button
            onClick={clearConverter}
            className="flex-1 rounded-xl bg-gray-600 px-5 py-3 font-bold text-white shadow-lg transition hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            Clear
          </button>

        </div>

        {/* Result */}
        {result && (
          <div className="mt-7 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-5 text-center shadow-inner">

            <p className="text-sm font-semibold text-gray-500 mb-2">
              Conversion Result
            </p>

            <p className="text-2xl font-extrabold text-blue-700">
              {result}
            </p>

          </div>
        )}
      </div>
    </div>
  );
}

export default TemperatureConverter;