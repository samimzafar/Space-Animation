import AllShowcase from "./components/AllShowcase";
import ContactSection from "./components/ContactSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/NavBar";
import ProductDevelopment from "./components/ProductDevelopment";
import Services from "./components/Services";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './globals.css';
import Footer from "./components/Footer";
function App() {
  return (
    <div className="App">
      <Navbar/>
      <HeroSection/>
      <ProductDevelopment/>
      <Services/>
      <AllShowcase/>
      <ContactSection/>
      <Footer/>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
