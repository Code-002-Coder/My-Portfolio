import React from 'react'
import "../index.css"
import "./Navbar.css"
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
        <nav className='navbar h-20'>
            <div className="left"><a href="/">Avadh.io</a></div>
            <div className="right">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/projects">Projects</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </div>
        </nav>
    </>
  )
}

export default Navbar
