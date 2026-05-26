import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Matera from './pages/Matera';
import AncientCivilizations from './pages/AncientCivilizations';
import SpongeCities from './pages/SpongeCities';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/matera" element={<Matera />} />
            <Route path="/ancient-civilizations" element={<AncientCivilizations />} />
            <Route path="/sponge-cities" element={<SpongeCities />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;