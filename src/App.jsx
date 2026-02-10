// src/App.jsx
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Location from './components/Location';
import BasicInfo from './components/BasicInfo';
import Attractions from './components/Attractions';
import Cuisine from './components/Cuisine';
import Culture from './components/Culture';
// import AnimeHistory from './components/AnimeHistory';
import Seasons from './components/Seasons';
import Arigato from './Arigato';
import Hero from './Components/Hero';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header />
      <Hero />
      <div className="container mx-auto px-4 py-8">
        <Location />
        <BasicInfo />
        <Attractions />
        <Cuisine />
        <Culture />
        {/* <AnimeHistory />
         <Seasons /> */}
      </div>
        <Arigato />
      <Footer />
    </div>
  );
}

export default App;