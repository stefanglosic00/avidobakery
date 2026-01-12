import React from 'react';
import IntroductionSection from '../components/IntroductionSection';
import GallerySection from '../components/GallerySection';
import './DespreNoi.css';
  console.log('DespreNoi page rendered');

function DespreNoi() {
  return (
    <div className="despre-noi-page">
      <IntroductionSection />
      <GallerySection />
    </div>
  );
}

export default DespreNoi;