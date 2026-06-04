import React from 'react'
import "./project.css"
import "./Button.jsx"
import AI from "../assets/AI.jpg"
import ECommerce from "../assets/Ecommerce.jpg"
import Netflix from "../assets/Netflix.webp"
import HE from "../assets/he.webp"

const projects = () => (
    <>
        <div className="heading">
            <h1>My Projects</h1>
            <p>Here are some of my recent projects. A collection of my projects focused on Web Development and Artificial Intelligence, showcasing my interest in building smart and scalable solutions.</p>
        </div>
        <div className="projects-container">
            
            {/* {AI} */}
            <div className="project-card">
                <div className='image'><img className='i' src={HE} alt="AI Project" /></div>
                <div className='content'>
                <h2>Heart Disease Prediction</h2>
                <p>This is a machine learning project that predicts the like lihood of heart disease based on patient data.</p>
                <div className='button'>
                    <button onClick={() => window.open(
                        "https://github.com/Code-002-Coder/Heart-Disease-Prediction",
                        "_blank"
                    )} type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">GitHub</button>
                    <button onClick={() => window.open(
                        "https://heart-dise.streamlit.app/",
                        "_blank"
                    )} type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">Open Project</button>
                </div>
                
                </div>
                
            </div>

            {/* {E-Commerce} */}
            <div className="project-card">
                <div className='image'><img className='i' src={AI} alt="E-Commerce Project" /></div>
                <div className='content'>
                <h2>AI Blog Generator</h2>
                <p>This is a website that generates blogs using AI. It is a web application built using React and Express.js.</p>
                <div className='button'>
                    <button onClick={() => window.open(
                        "https://github.com/Code-002-Coder/AI-Blog-Generator",
                        "_blank"
                    )} type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">GitHub</button>
                    <button onClick={() => window.open(
                        "https://ai-blog-generator-secq.vercel.app/",
                        "_blank"
                    )} type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">Open Project</button>
                </div>
                
                </div>
                
            </div>

            {/* {Netflix} */}
            {/* <div className="project-card">
                <div className='image'><img className='i' src={Netflix} alt="Netflix Project" /></div>
                <div className='content'>
                <h2>Netflix Clone</h2>
                <p>This is a clone of an netflix Landing page using HTML and CSS.</p>
                <div className='button'>
                    <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">GitHub</button>
                    <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">Open Project</button>
                </div>
                
                </div>
                
            </div> */}


        </div>
    </>
)

export default projects
