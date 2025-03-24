import React, { useState } from "react";
import Navbar from "./Navbar";
import "leaflet/dist/leaflet.css";

// Utility function to introduce a delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Pin = () => {
    const [suggestions, setSuggestions] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [ratings, setRatings] = useState({});
    const [ratingInput, setRatingInput] = useState(0);
    const [commentInput, setCommentInput] = useState("");

   

    const handleInputChange = async (e) => {
        const value = e.target.value;

        if (value.length >= 1) {
            try {
                await delay(2000);
                const response = await fetch(
                    `https://photon.komoot.io/api/?q=${value}&limit=5`
                );
                const data = await response.json();
                setSuggestions(data.features);
            } catch (error) {
                console.error("Error fetching data from Photon:", error);
            }
        } else {
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (suggestion) => {
        const addressString = [
            suggestion.properties.name,
            suggestion.properties.city,
            suggestion.properties.postcode,
            suggestion.properties.country,
        ]
            .filter((part) => part)
            .join(", ");

        setSelectedLocation({
            id: suggestion.properties.osm_id || suggestion.properties.osm_type,
            name: addressString,
        });
        setSuggestions([]);
    };

    const handleRatingSubmit = async () => {
        if (selectedLocation) {
            const locationId = selectedLocation.id;
            const userName = localStorage.getItem('username'); // Fetch the user's name

            setRatings((prevRatings) => {
                const currentRatings = prevRatings[locationId] || [];
                const updatedRatings = [
                    ...currentRatings,
                    {
                        rating: ratingInput,
                        comment: commentInput,
                        name: userName, // Use the fetched name
                    },
                ];
                return {
                    ...prevRatings,
                    [locationId]: updatedRatings,
                };
            });
            setRatingInput(0);
            setCommentInput("");
        }
    };

    const calculateAverageRating = (locationId) => {
        const locationRatings = ratings[locationId] || [];
        if (locationRatings.length === 0) return 0;
        const total = locationRatings.reduce((sum, entry) => sum + entry.rating, 0);
        return (total / locationRatings.length).toFixed(1);
    };

    const sortedLocations = Object.keys(ratings)
        .map((locationId) => ({
            id: locationId,
            name: ratings[locationId][0]?.name || "Unknown",
            averageRating: calculateAverageRating(locationId),
            reviews: ratings[locationId],
        }))
        .sort((a, b) => b.averageRating - a.averageRating);

    return (
        <div>
            <Navbar />
            <div className="container-fluid">
                <div className="row vh-100">
                    <div className="col-12 pt-3">
                        <form className="row g-3">
                            <div className="col-12">
                                <label htmlFor="inputLocation" className="form-label">
                                    Search Location
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="inputLocation"
                                    placeholder="Enter location name"
                                    onChange={handleInputChange}
                                />
                                {selectedLocation && (
                                    <p className="mt-2">
                                        <strong>Selected Location:</strong> {selectedLocation.name}
                                    </p>
                                )}

                                {suggestions.length > 0 && (
                                    <ul
                                        className="list-group mt-2"
                                        style={{ maxHeight: "200px", overflowY: "auto" }}
                                    >
                                        {suggestions.map((suggestion, index) => {
                                            const formattedAddress = [
                                                suggestion.properties.name,
                                                suggestion.properties.city,
                                                suggestion.properties.postcode,
                                                suggestion.properties.country,
                                            ]
                                                .filter((part) => part)
                                                .join(", ");

                                            return (
                                                <li
                                                    key={index}
                                                    className="list-group-item list-group-item-action"
                                                    onClick={() => handleSuggestionClick(suggestion)}
                                                >
                                                    {formattedAddress}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </div>

                            {selectedLocation && (
                                <div className="col-12 mt-3">
                                    <label className="form-label mt-3">Rate this location</label>
                                    <div>
                                        {[1, 2, 3, 4, 5].map((value) => (
                                            <label key={value} className="me-2">
                                                <input
                                                    type="radio"
                                                    name="rating"
                                                    value={value}
                                                    checked={ratingInput === value}
                                                    onChange={() => setRatingInput(value)}
                                                />{" "}
                                                {value}
                                            </label>
                                        ))}
                                    </div>

                                    <label htmlFor="comment" className="form-label mt-2">
                                        Comment
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="comment"
                                        rows="3"
                                        value={commentInput}
                                        onChange={(e) => setCommentInput(e.target.value)}
                                    ></textarea>
                                    <button
                                        type="button"
                                        className="btn btn-success mt-2"
                                        onClick={handleRatingSubmit}
                                    >
                                        Submit Rating
                                    </button>
                                </div>
                            )}
                        </form>

                        <div className="mt-4">
                            <h5>Top Rated Locations</h5>
                            <ul className="list-group">
                                {sortedLocations.map((location) => (
                                    <li key={location.id} className="list-group-item">
                                        <strong>{location.name}</strong> - Average Rating:{" "}
                                        {location.averageRating}
                                        <ul className="mt-2">
                                            {location.reviews.map((review, index) => (
                                                <li key={index}>
                                                    {review.name} , {review.rating} : {" "}
                                                    {review.comment}
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pin;
