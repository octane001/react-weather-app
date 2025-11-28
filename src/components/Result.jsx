import { Zap, MapPin } from "lucide-react";

export default function Result({ location, weather }) {
    if (!location || !weather) return null;


    const getWeatherDescription = (code) => {

        if (code >= 95) return "Thunderstorm";
        if (code >= 80) return "Rain Showers";
        if (code >= 71) return "Snow Fall";
        if (code >= 51) return "Drizzle";
        if (code >= 45) return "Fog";
        if (code >= 3) return "Overcast";
        if (code >= 1) return "Partly Cloudy";
        return "Clear Sky";
    };

    const weatherDescription = getWeatherDescription(weather.weathercode);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-10">
            <h2 className="text-2xl font-bold mb-5 text-blue-600 flex items-center gap-2">
                <Zap className="h-6 w-6" /> Current Weather
            </h2>

            <div className="space-y-4">

                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-2">
                        <MapPin className="h-5 w-5 text-blue-500" /> Location Details
                    </h3>
                    <p className="text-gray-800">
                        <span className="font-semibold">Name:</span>{" "}
                        {location.currentName || "N/A"}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                        <span className="font-semibold">Lat/Lon:</span> {location.lat.toFixed(5)}, {location.lon.toFixed(5)}
                    </p>
                </div>


                <div className="p-5 bg-blue-600 text-white rounded-xl shadow-lg">
                    <p className="text-4xl font-extrabold mb-1">
                        {weather.temperature}°C
                    </p>
                    <p className="text-lg font-medium mb-3">{weatherDescription}</p>

                    <div className="pt-3 border-t border-blue-500/50 space-y-1 text-sm">
                        <p>
                            <span className="font-semibold">Wind Speed:</span>{" "}
                            {weather.windspeed} m/s
                        </p>
                        <p>
                            <span className="font-semibold">Wind Direction:</span>{" "}
                            {weather.winddirection}°
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}