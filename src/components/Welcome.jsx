import React from 'react';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import '../styles/welcome.css';


const Welcome = () => {
  return (
    <div className="welcome-container">
      <img src={img1} alt="Top" className="top-img" />
      <img src={img2} alt="Bottom" className="bottom-img" />
    </div>
  );
};

export default Welcome;
