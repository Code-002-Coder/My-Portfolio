import React from 'react'
import './About.css'
import { DiPython, DiHtml5, DiCss3, DiJavascript1, DiJava, DiReact, DiBootstrap } from "react-icons/di";
import { SiTailwindcss, SiCplusplus, SiC, SiDotnet } from "react-icons/si";

const About = () => {
  return (
    <div id='about'>
      <h1>About Page</h1>
      <div id='heading'>
        <li><h2>Building the future of AI, One Line at a Time</h2></li>
        <p>I'm Avadh, a BCA student at Veer Narmad South Gujarat University(VNSGU) and an aspiring Artificial Intelligence and Machine Learning Engineer.</p>
      </div>
      <div id='heading'>
        <h2>My Academic Journey</h2>
        <p>Currently, I'm pursuing my BCA degree, where I've been honing my skills in programming, data analysis, and machine learning. My coursework has provided me with a solid foundation in computer science principles and practical applications of AI.</p>
      </div>
      <div id='lang-info'>
        <h2>Programming Languages and Frameworks</h2>
        <div id='lang'>
          <div id='icon'>
            <img src="python.png" alt="Python" />
            <b><h5>Python</h5></b>
          </div>
          <div id='icon'>
            <img src="html.png" alt="HTML5" />
            <b><h5>HTML5</h5></b>
          </div>
          <div id='icon'>
            <img src="css-3.png" alt="CSS3" />
            <b><h5>CSS3</h5></b>
          </div>
          <div id='icon'>
            <img src="js.png" alt="JavaScript" />
            <b><h5>JavaScript</h5></b>
          </div>
          <div id='icon'>
            <img src="letter-c.png" alt="C" />
            <b><h5>C</h5></b>
          </div>
          <div id='icon'>
            <img src="c-.png" alt="C++" />
            <b><h5>C++</h5></b>
          </div>
          <div id='icon'>
            <img src="physics.png" alt="React JS" />
            <b><h5>React JS</h5></b>
          </div>
          <div id='icon'>
            <img src="Next.js.png" alt="Next.js" />
            <b><h5>Next.js</h5></b>
          </div>
          <div id='icon'>
            <img src="bootstrap.png" alt="Bootstrap" />
            <b><h5>Bootstrap</h5></b>
          </div>
          <div id='icon'>
            <img src="Tailwind CSS.png" alt="Tailwind CSS" />
            <b><h5>Tailwind CSS</h5></b>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About






{/* <div style={{ display: 'flex', gap: '20px', fontSize: '40px' }}>
            <DiPython title="Python" color="#3776ab" />
            <DiHtml5 title="HTML5" color="#e34f26" />
            <DiCss3 title="CSS3" color="#1572b6" />
            <DiJavascript1 title="JavaScript" color="#f7df1e" />
            <SiC title="C" color="#A8B9CC" />
            <SiCplusplus title="C++" color="#00599C" />
            <DiJava title="Java" color="#007396" />
            <SiDotnet title=".NET" color="#512BD4" />
            <DiBootstrap title="Bootstrap" color="#7952b3" />
            <SiTailwindcss title="Tailwind CSS" color="#06B6D4" />
            <DiReact title="React JS" color="#61dafb" />
          </div> */}