// MapPreview.jsx
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useRef, useEffect } from "react";
import axios from "axios";

// 🔹 Component to auto-move map when location changes
function FlyToLocation({ lat, lon }) {
    const map = useMap();
    useEffect(() => {
        if (lat && lon) {
            map.flyTo([lat, lon], 13, { duration: 1.2 });
        }
    }, [lat, lon, map]);
    return null;
}

export default function MapPreview({ location, setLocation, setWeather }) {
    const markerRef = useRef();

    async function onDragEnd() {
        const marker = markerRef.current;
        if (!marker) return;
        const { lat, lng } = marker.getLatLng();

        setLocation((prev) => ({
            ...prev,
            lat,
            lon: lng,
        }));

        // Reverse Geocoding
        try {
            const reverseUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=en`;
            const res = await axios.get(reverseUrl);
            const displayName = res.data?.display_name
                ? res.data.display_name
                : `Lat ${lat.toFixed(5)}, Lon ${lng.toFixed(5)}`;

            setLocation((prev) => ({
                ...prev,
                currentName: displayName,
            }));
        } catch (err) {
            console.error("Reverse geocode failed:", err);
            setLocation((prev) => ({
                ...prev,
                currentName: `Lat ${lat.toFixed(5)}, Lon ${lng.toFixed(5)}`,
            }));
        }

        // Fetch Weather
        try {
            const weatherRes = await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`
            );
            setWeather(weatherRes.data.current_weather);
        } catch (err) {
            console.error("Weather fetch error:", err);
        }
    }

    if (!location || location.lat == null) return null;

    return (
        <div className="h-full">
            <div className="h-[400px] rounded-2xl overflow-hidden">
                <MapContainer
                    center={[location.lat, location.lon]}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                    {/* 🔹 Move map whenever searched location updates */}
                    <FlyToLocation lat={location.lat} lon={location.lon} />

                    <Marker
                        position={[location.lat, location.lon]}
                        draggable={true}
                        ref={markerRef}
                        eventHandlers={{ dragend: onDragEnd }}
                    >
                        <Popup>
                            <div className="font-semibold text-blue-600">
                                {location.currentName ||
                                    location.originalName ||
                                    "Selected Location"}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                Drag marker to change location
                            </div>
                        </Popup>
                    </Marker>
                </MapContainer>
            </div>
        </div>
    );
}