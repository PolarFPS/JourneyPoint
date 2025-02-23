import React from 'react'
import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer} from "react-leaflet"
import Navbar from "./Navbar"
import Footer from "./footer"

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {

  return (
    <div classname="home-container">
      <Navbar />
      <MapContainer center={[43.7, -79.42]} zoom={10}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

      </MapContainer>
    
      <p class="display-1 text-center pt-5">Welcome to JourneyPoint!</p>

      <Footer />
    </div>
  )
}

export default Home