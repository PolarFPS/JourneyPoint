import './App.css';
import "./../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Navbar from "./Components/Navbar"
import Footer from "./Components/footer"

function App() {
  return (
    <div className="main-content">
      <Navbar />
      {/* Main content goes here */}
      <div className="container">
        {/* Add your page content here */}
      </div>
      <Footer />
    </div>

  );
}

export default App;
