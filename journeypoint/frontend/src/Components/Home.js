import React from 'react'
import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet"
import Navbar from "./Navbar"
import Footer from "./footer"
import L from "leaflet";
import pin from "../images/pin.png";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [pins, setPins] = useState([]); // Stores dropped pins
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pinMode, setPinMode] = useState(false); // Pin placement toggle

  // Fetch username and login status from localStorage
  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    const storedLoginStatus = localStorage.getItem('login');

    if (storedUsername && storedLoginStatus === 'true') {
      setUsername(storedUsername);
      setIsLoggedIn(true);
    }
  }, []);

  // Function to handle pin placement
  const MapClickHandler = () => {
    useMapEvents({
      click: (e) => {
        const { lat, lng } = e.latlng;
        const newPin = { lat, lng };

        // Show confirmation dialog
        const confirmSave = window.confirm(`Save this pin at (${lat.toFixed(5)}, ${lng.toFixed(5)})?`);
        if (confirmSave) {
          setPins((prevPins) => [...prevPins, newPin]);

          // Send to backend
          fetch('http://your-backend-api.com/savePin', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: username || "Guest",
              coordinates: newPin,
            }),
          })
            .then((response) => response.json())
            .then((data) => console.log("Pin saved:", data))
            .catch((error) => console.error("Error saving pin:", error));
        }
      },
    });

    return null;
  };

  // Custom pin icon
  const pinIcon = new L.Icon({
    iconUrl: pin,
    iconSize: [30, 40], // Adjust size as needed
    iconAnchor: [15, 40],
    popupAnchor: [0, -40],
  });

  useEffect(() => {
    fetch("https://jp-backend-kc80.onrender.com/api/pins")
      .then((res) => res.json())
      .then((data) => {
        const validPins = data.filter(pin => pin.x !== 0 || pin.y !== 0);
        setPins(validPins);
      })
      .catch((err) => console.error("Error fetching pins:", err));
  }, []);

  return (
    <div className="home-container">
      <link rel="stylesheet" href="../App.css"></link>
      <Navbar />

      <div className="container-fluid p-4">
        <div className="row">
          <div className="col">
            <MapContainer center={[43.7, -79.42]} zoom={10} id='map'>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {pinMode && <MapClickHandler />}

              {pins.map((pin) => (
                <Marker key={pin.id} position={[pin.y, pin.x]} icon={pinIcon}>
                  <Popup>
                    <strong>{pin.pin_name || "Unnamed Pin"}</strong>
                    <br />
                    {pin.description || "No description available"}
                    <br />
                    <em>By: {pin.username}</em>
                    <br />
                    <small>Category: {pin.category || "Unknown"}</small>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
          <div className="col text-center">
            {/* Dynamic Heading */}
            <h1 className="display-1 mb-4">
              {username ? `Welcome back, ${username}!` : "Welcome to JourneyPoint!"}
            </h1>

            <div className="row mt-5">
              {/* First Section */}
              <h2 className='display-5'>Explore New Destinations</h2>
              <p>
                Discover new places by exploring pins from travelers around the world. Get inspiration
                for your next adventure by seeing where others have been and reading their experiences.
                Whether you're planning a trip or just dreaming of one, JourneyPoint helps you find your next destination!
              </p>

              {/* Second Section */}
              <div className="row mt-5">
                <h2 className='display-5'>Share Your Experiences</h2>
                <p>
                  Share your travel stories and experiences with the JourneyPoint community. Pin your favorite locations, add descriptions, and connect with fellow travelers who have visited the same spots.
                  Engage in real-time conversations and inspire others with your adventures!
                </p>
              </div>

              <div className="row mt-5">
                <h2 className='display-5'>Completely Free</h2>
                <p>
                  JourneyPoint is completely free and open source, with all features available to every user without any cost. We believe in making travel connections accessible to everyone, and we’re committed to keeping it that way. If you’d
                  like to support the platform, we accept donations to help cover the costs of running and improving JourneyPoint.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating pin button */}
      <button
        className={`pin-button ${pinMode ? 'active' : ''}`}
        onClick={() => setPinMode(!pinMode)}
      >
        <img src={pin} alt="Pin" width="24" height="24" />
      </button>

      <Footer />

      {/* Styles for the floating button */}
      <style>
        {`
          #map {
            position: relative; /* Ensure the map is the reference for absolute positioning */
          }

          .pin-button {
            position: absolute;
            bottom: -65px;
            left: 40px;
            background-color: ${pinMode ? '#154475' : '#007bff'};
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: background-color 0.3s;
          }

          .pin-button:hover {
            background-color: ${pinMode ? '#0d2a47' : '#0056b3'};
          }
          
          .pin-button img {
            width: 24px;
            height: 30px;
          }
        `}
      </style>
    </div>
  );
}

export default Home;
