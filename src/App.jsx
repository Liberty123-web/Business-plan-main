import './App.css'
import Navbar from './key-to-site/Navbar/Navbar.jsx';
import Hemo from './key-to-site/Home/Home.jsx'; // Verify if file is Hemo.jsx or Home.jsx
import About from './key-to-site/About/About.jsx';
import Services from './key-to-site/Service/Service.jsx';
import Pricing from './key-to-site/Price/Pricing.jsx';
import Contact from './key-to-site/Contact/Contact.jsx';

import AboutHome from './key-to-site/Home/AboutHome.jsx';
import ServiceHome from './key-to-site/Home/ServiceHome.jsx';
import PriceHome from './key-to-site/Home/PriceHome.jsx';
import FootHome from './key-to-site/Home/FootHome.jsx';
import { BrowserRouter as Router, Routes, Route, HashRouter } from 'react-router-dom'

function App() {

  return (
    <>

      <Router>

        <Navbar />


        <Routes>

          <Route path="/" element={
            <>
              <Hemo />
              <AboutHome />
              <ServiceHome />
              <PriceHome />
              <FootHome />
            </>
          } />

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>




      </Router>
    </>
  )
}

export default App
