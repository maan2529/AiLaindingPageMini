import React from 'react';
import Navigation from './Navigation';
import Button from './Button';
import Features from './Features.jsx';
import Main from './Main.jsx';
import Pricing from './Pricing.jsx';
import Reviews from './Reviews.jsx';
import Footer from './Footer.jsx';
const Hero = () => {
  return (
    <div>
      <Navigation />

      <Main />
      <section id="features"><Features /></section>
      <section id="pricing"><Pricing /></section>
      <section id="reviews"><Reviews /></section>



      <Footer />
    </div>
  );
};

export default Hero;
