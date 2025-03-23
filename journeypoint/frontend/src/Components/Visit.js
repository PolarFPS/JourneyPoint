import React, { useState, useRef, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";  // Import Leaflet

import Navbar from "./Navbar"

// Utility function to introduce a delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Pin = () => {
    const [address, setAddress] = useState(""); // Store address input
    const [suggestions, setSuggestions] = useState([]); // Store suggestions
    const [selectedLocation, setSelectedLocation] = useState(null); // Store selected location coordinates
    const [fullAddress, setFullAddress] = useState(""); // Store full address in format "address, city, postal code, country"

    const mapRef = useRef(null); // Reference to the map div
    const mapInstance = useRef(null); // Reference to the map instance

    // Initialize map when component mounts
    useEffect(() => {
        if (!mapInstance.current) {
            const map = L.map(mapRef.current, {
                center: [43.7, -79.42],  // Default center (Toronto)
                zoom: 10,  // Default zoom level
            });

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors",
            }).addTo(map);

            mapInstance.current = map; // Store map instance for future use
        }
    }, []); // Empty dependency array to run only once on mount

    // Handle input change
    const handleInputChange = async (e) => {
        const value = e.target.value;
        setAddress(value);

        // Only call the API if the input has 3 or more characters
        if (value.length >= 1) {
            try {
                await delay(2000);
                const response = await fetch(
                    `https://photon.komoot.io/api/?q=${value}&limit=5`
                );
                const data = await response.json();

                // Set the suggestions from Photon API
                setSuggestions(data.features); // Photon API uses 'features' as the property name
            } catch (error) {
                console.error("Error fetching data from Photon:", error);
            }
        } else {
            setSuggestions([]); // Clear suggestions if the input is less than 1 character
        }
    };

    // Handle the user selecting a suggestion
    const handleSuggestionClick = (suggestion) => {
        // Correctly extract lat and lon from the coordinates array
        const [lon, lat] = suggestion.geometry.coordinates;

        setSelectedLocation({ lat, lon });
        setSuggestions([]);

        // Format full address and set it in the input field
        const addressString = [
            suggestion.properties.name,
            suggestion.properties.city,
            suggestion.properties.postcode,
            suggestion.properties.country,
        ]
            .filter((part) => part) // Remove undefined or null values
            .join(", ");

        setFullAddress(addressString); // Set the full address
        setAddress(addressString); // Update the input field with the full address
    };

    // Handle the user clicking the "Visit" button
    const handleVisitClick = () => {
        if (selectedLocation && mapInstance.current) {
            const map = mapInstance.current;
            map.flyTo([selectedLocation.lat, selectedLocation.lon], 14); // Fly to the selected location with zoom level 14
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container-fluid">
                <div className="row row-cols-2 vh-100">
                    <div className="col-7 px-0">
                        <div
                            id="mapRef"
                            ref={mapRef}
                        ></div>
                    </div>
                    <div className="col-5 pt-3">
                        <form className="row g-3">
                            <div className="col-12">
                                <label htmlFor="inputAddress" className="form-label">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="inputAddress"
                                    placeholder="Toronto, Ontario, Canada"
                                    value={address}
                                    onChange={handleInputChange} // Handles input change and API call
                                />

                                {/* Show Suggestions */}
                                {suggestions.length > 0 && address.trim().length >= 1 && (
                                    <ul
                                        className="list-group mt-2"
                                        style={{ maxHeight: "200px", overflowY: "auto" }}
                                    >
                                        {suggestions.map((suggestion, index) => {
                                            // Format the suggestion address as "address, city, postal code, country"
                                            const formattedAddress = [
                                                suggestion.properties.name, // Address
                                                suggestion.properties.city, // City
                                                suggestion.properties.postcode, // Postal code
                                                suggestion.properties.country, // Country
                                            ]
                                                .filter((part) => part) // Remove undefined or null values
                                                .join(", "); // Join them with a comma and space

                                            return (
                                                <li
                                                    key={index}
                                                    className="list-group-item list-group-item-action"
                                                    onClick={() => handleSuggestionClick(suggestion)} // Handle suggestion click
                                                >
                                                    {formattedAddress} {/* Display the formatted address */}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </div>

                            <div className="col-12">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleVisitClick} // Handles the "Visit" button click
                                >
                                    Visit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pin;
