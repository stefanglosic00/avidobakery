import React from 'react';
import './IntroductionSection.css';

const IntroductionSection = () => {
  return (
    <section id="despre-noi" className="introduction">
      <div className="container">
        <h2 className="fade-in-up">Despre Noi</h2>
        <div className="intro-content">
          <div className="intro-text fade-in-up animation-delay-1">
            <p className="fade-in-up animation-delay-2">
              Bun venit la Avido, un loc dedicat gusturilor simple și autentice. Credem în ingrediente curate, în coacerea atentă și într-un proces făcut cu grijă.
            </p>
            <p className="fade-in-up animation-delay-3">
              Fiecare produs este pregătit zilnic, în loturi mici, cu atenție la detalii. De la pâinea proaspătă cu crustă aurie, la prăjiturile și produsele de patiserie fine, ne dorim să vă oferim arome echilibrate și naturale.
            </p>
            <p className="fade-in-up animation-delay-4">
              Folosim făină de calitate, unt adevărat și ingrediente naturale, selectate cu responsabilitate. Nimic în plus, doar ceea ce contează pentru gust.
            </p>
            <p className="fade-in-up animation-delay-5">
              Vă invităm să descoperiți pâinea noastră artizanală, patiseria proaspăt coaptă și deserturile care aduc un moment de bucurie.
            </p>
          </div>
          <div className="intro-image fade-in-up animation-delay-1">
            <img src="https://images.unsplash.com/photo-1598373182133-52452f7691ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                 alt="Brutar tradițional la lucru" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroductionSection;