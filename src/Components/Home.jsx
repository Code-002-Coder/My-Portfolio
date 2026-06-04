import React from 'react'
import "../index.css"
import "./App.css"
import profileImg from "../assets/profile.jpeg";
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <>
        
      <div className='container'>
        <div className='info'>
          <h1>Hy, I am a Avadh</h1>
          <div className="animated-text">
            I'm a <span></span>
          </div>
          <p>I am a Frontend Developer. I have experience in HTML, CSS, JavaScript, React, and Tailwind CSS. I am always eager to learn new technologies and improve my skills.</p>
          <div className="buttons">
          {/* <button onClick={() => Navigate("./Contact.jsx")}>Contact Me  </button> */}
          <Link to="/contact" className="nav-link ml-8">Contact Me</Link>
          <Link to="/projects" className="nav-link">Check Projects</Link>
          </div>
        </div>
        <div className="profile-container">
          <img src={profileImg} alt="profile" className="profile-img" />
        </div>
      </div>
    </>
  )
}

export default Home
