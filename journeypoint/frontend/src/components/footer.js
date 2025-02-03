import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 text-center">
      <img
        src={require('./fronted/images/JourneyPoint.png')}
        alt="Journeypoint Logo"
        className="mb-4"
        style={{ width: '100px' }} 
      />
      <p className="text-sm">&copy; {new Date().getFullYear()} JourneyPoint. All rights reserved.</p>
    </footer>
  );
};

export default Footer;