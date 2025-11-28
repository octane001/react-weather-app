import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MapPreview from "./components/MapPreview";
import Result from "./components/Result";

export default function App() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">


      <div className="max-w-4xl mx-auto bg-white p-5 rounded-2xl shadow-xl border border-gray-100 mb-8">
        <SearchBar setLocation={setLocation} setWeather={setWeather} />

      </div>


      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 h-full">
            {location ? (
              <MapPreview
                location={location}
                setLocation={setLocation}
                setWeather={setWeather}
              />
            ) : (
              <div className="flex items-center justify-center h-[400px] text-gray-500">
                Search for a location to load the map.
              </div>
            )}
          </div>
        </div>


        <div className="lg:col-span-1">
          {weather && <Result location={location} weather={weather} />}
        </div>
      </div>
    </div>
  );
}