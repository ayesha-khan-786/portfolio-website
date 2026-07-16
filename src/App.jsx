import { useState } from 'react'
import './App.css'

function App() {
return (
    <>
     <div className ="container">
        <img src="assets/b2.jpg" alt="Background Image" className='background-img'/>

        <header>
          <div className="left">
            <img src="assets/aklogo.jpg" alt="Logo image" />
            <h1><span>Ayesha Khan</span></h1>
          </div>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#resume">Resume</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="box-icons">
            <a href="https://www.linkedin.com/in/ayeshakhan61996/"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="https://github.com/ayesha-khan-786"><i className="fa-brands fa-github"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </header>

        <div className='blackhole-box'>
            <video loop autoPlay muted plays-inline src="assets/blackhole.mp4" type='video/mp4'></video>
        </div>
      
      </div>
    </>
  )
}
export default App
