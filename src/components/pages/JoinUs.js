import React from 'react';
import '../../App.css';
import './JoinUs.css';
import Footer from '../Footer';

function JoinUs() {
  return (
    <>
    {/* hero section */}
      <div className="joinus-hero">
        <h1>Join Us</h1>
      </div>

      {/* content */}
      <div className="joinus-padding">
        <p className="joinus-subscription-heading">
          Sign up here for good emails
        </p>
        <p className="joinus-subscription-text">
          We send a weekly digest and occasional event and action 
          reminders. That's it!

          {/* add sign up button and move to left */}
        </p>
        <div className="input-areas">
            <form>
                <input type="email" name="email" placeholder="Email
                Address" className="joinus-input"/>
                {/* <Button 
                  buttonStyle="btn--primary"
                  buttonSize="btn--medium"
                  className="signup-form-button"
                  >
                    Sign Up
                </Button> */}
            </form>
        </div>
      </div>
    </>
  )
}

export default JoinUs

// sign up