import Footer from '../Footer';
import '../../App.css';
import './TakeAction.css';

import React from 'react'

function TakeAction() {
  return (
    <>
      {/* hero section */}
      <div className="takeaction-hero">
        <h1>Take Action</h1>
      </div>

      {/* content */}
      <div className="takeaction-content">
        <p>
          Get involved, volunteer, support cause, links to 
          informational websites to learn more about science
        </p>
        <p>
          Donation options
        </p>
      </div>

      <Footer />
    </>
  )
}

export default TakeAction