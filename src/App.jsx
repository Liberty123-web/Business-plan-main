import './App.css'
import Navbar from './key-to-site/Navbar/Navbar.jsx';
import Home from './key-to-site/Home/Home.jsx'; //
import About from './key-to-site/About/About.jsx';
import Services from './key-to-site/Service/Service.jsx';
import Pricing from './key-to-site/Price/Pricing.jsx';
import Contact from './key-to-site/Contact/Contact.jsx';

import Abouthome from './key-to-site/Home/Abouthome.jsx';
import Servicehome from './key-to-site/Home/Servicehome.jsx';
import Pricehome from './key-to-site/Home/Pricehome.jsx';
import Foothome from './key-to-site/Home/Foothome.jsx';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <>

      <Router>

        <Navbar />


        <Routes>

          <Route path="/" element={
            <>
              <Home />
              <Abouthome />
              <Servicehome />
              <Pricehome />
            </>
          } />

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Foothome />

      </Router>
    </>
  )
}

export default App
