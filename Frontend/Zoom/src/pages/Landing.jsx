import React from 'react'
import "../App.css"
import { Link } from 'react-router-dom'
export default function Landing() {
  return (
    <div className="LandingPageContainer">
      <nav>
        <div className="navheader"> <h2> Video Call  </h2> </div>
        <div className="navlist"> 
          <p> Join as guest</p>
          <p> Register</p>
          <div role='button'>
            <p> Login</p>
          </div>
     
           </div>
      </nav>
      <div className="landingMainContainer">
        <div>
          <h1> <span style={{color :"orange"}}>Connect</span> with your loved Ones</h1>
          <p> Cover a distance by video call</p>
          <div role='button'>
             <Link to={"/authenticate"}>
             Get Started
          </Link>
          </div>
        </div>
        <div>
        <img src='/public/calling.jpg' alt="Video call" ></img>
        </div>

      </div>
    </div>
  )
}
