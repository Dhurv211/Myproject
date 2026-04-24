import React from 'react'

const EventCandidate = () => {
      const goToLoginReact = () => {
    window.location.pathname = "/login"; // changes URL to /login
  };
  const goToRegisterReact = () => {
    window.location.pathname = "/RegisterPage"
  };

  return (
    <div>
       <div className="app-container">
      <div className="centered-box">
        <h1 className="title">Login And Register</h1>
        <div className="buttons-container">
          <button className="btn btn-primary" onClick={goToLoginReact}>Candidate Login</button>
          
        </div>
        <div className='border-1'></div>
        <div className='buttons-container1'>
            <button className="btn btn-secondary" onClick={goToRegisterReact}>Candidate Register</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default EventCandidate
