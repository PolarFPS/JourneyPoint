import './App.css';
import "leaflet/dist/leaflet.css"
import "./../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Navbar from "./Components/Navbar"
import Footer from "./Components/footer"
import AccountCreation from './Components/AccountCreation';
import Home from "./Components/Home"

import { MapContainer, TileLayer} from "react-leaflet"
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="main-content">
        <Navbar />
        <Home />
        <Footer />

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/accountcreation" element={<AccountCreation />} />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;
