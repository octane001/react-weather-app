import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Search, MapPin } from "lucide-react";

export default function SearchBar({ setLocation, setWeather }) {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [debouncedValue, setDebouncedValue] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false); 
    const containerRef = useRef(null);

   
    useEffect(() => {
        const delay = setTimeout(() => setDebouncedValue(query), 500);
        return () => clearTimeout(delay);
    }, [query]);

    
    useEffect(() => {
        if (debouncedValue.length < 3) {
            return;
        }

        let cancelled = false;

        (async () => {
            try {
                const res = await axios.get(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                        debouncedValue
                    )}&addressdetails=1&limit=5`
                );
                if (!cancelled) setSuggestions(res.data);
            } catch (err) {
                console.error("Suggestion error:", err);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [debouncedValue]);

    
    useEffect(() => {
        function handleClick(e) {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                
                setSuggestions([]); 
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    async function selectPlace(place) {
        setQuery(place.display_name);
        setSuggestions([]); 
        
        
        setShowSuggestions(false); 

        
        setDebouncedValue("");

        const lat = parseFloat(place.lat);
        const lon = parseFloat(place.lon);

        setLocation({
            originalName: place.display_name,
            currentName: place.display_name,
            lat,
            lon,
        });

        try {
            const weatherRes = await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            );
            setWeather(weatherRes.data.current_weather);
        } catch (err) {
            console.error("Weather fetch error:", err);
        }
    }

    
    async function handleKeyPress(e) {
        if (e.key === "Enter" && suggestions.length > 0) {
            selectPlace(suggestions[0]); // pick first result
        }
    }

   
    const handleQueryChange = (e) => {
        const newQuery = e.target.value;
        setQuery(newQuery);

        if (newQuery.length < 3) {
            setSuggestions([]);
           
            setShowSuggestions(false);
        } else {
            
            setShowSuggestions(true); 
        }
    };


    return (
        <div ref={containerRef} className="relative w-full">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search location (e.g., Ranchi, Kolkata, Dum Dum, etc.)..."
                    value={query}
                    onChange={handleQueryChange}
                    onKeyDown={handleKeyPress}
                    
                    onFocus={() => query.length >= 3 && setShowSuggestions(true)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 text-gray-700"
                />
            </div>

           
            {suggestions.length > 0 && showSuggestions && (
                <ul className="absolute w-full bg-white mt-2 border border-gray-200 rounded-xl shadow-2xl z-10 max-h-60 overflow-y-auto divide-y divide-gray-100">
                    {suggestions.map((place) => (
                        <li
                            key={place.place_id}
                            onClick={() => selectPlace(place)}
                            className="px-4 py-3 flex items-start gap-3 hover:bg-blue-50 cursor-pointer transition duration-150"
                        >
                            <MapPin className="h-5 w-5 text-blue-500 mt-1 shrink-0" />
                            <div className="flex flex-col">
                                <span className="font-medium text-gray-800">
                                    {place.address.name || place.display_name.split(",")[0]}
                                </span>
                                <span className="text-sm text-gray-500 truncate">
                                    {place.display_name}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}