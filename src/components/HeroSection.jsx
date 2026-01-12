import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content fade-in-up">
        <h1 className="fade-in-up animation-delay-1">Avido Bakery</h1>
        <p className="subtitle fade-in-up animation-delay-2">Arome care aduc bucurie</p>
        <p className="description fade-in-up animation-delay-3">
          Descoperă aromele autentice ale pâinii proaspete și ale prăjiturilor tradiționale,
          preparate cu dragoste în fiecare dimineață.
        </p>
        <Link to="/despre-noi" className="btn hero-btn fade-in-up animation-delay-4">Despre Noi</Link>
      </div>
    </section>
  );
};

export default HeroSection;