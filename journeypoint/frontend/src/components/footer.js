import React from 'react';

const Footer = () => {
  return (
    // <footer id="footer" className="bg-gray-800 text-white py-4 text-center">
    //   <img
    //     src={require('../images/JourneyPoint.png')}
    //     alt="Journeypoint Logo"
    //     className="mb-4"
    //     style={{ width: '100px' }} 
    //   />
    //   <p id="footerText" className="text-sm">&copy; {new Date().getFullYear()} JourneyPoint. All rights reserved.</p>
    // </footer>

    <footer class="bg-dark py-5 mt-5 fixed-bottom">
      <div class="container text-light text-center">
        <p class="display-5 mb-3">JourneyPoint</p>
        <small class="text-white-50">&copy; {new Date().getFullYear()} JourneyPoint. All rights reserved.</small>
      </div>

    </footer>
  );
};

export default Footer;