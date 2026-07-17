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

        <section className='hero'>
            <div className="hero-info">
              <div className="hero-info-title">
                <i class="fa-brands fa-sketch"></i>
                 &nbsp;Full-stack Developer Portfolio
              </div>
              <br />
              <h1>Providing <span className="gradient">the best</span> Project <span className="gradient">Experience</span></h1>
              <br />
              <p>I'm a Full-stack developer with Experience in website, Mobile and Software Development. Check out my projects and skills.</p>
        
              <button><i class="fa-solid fa-circle-user"></i>&nbsp; Contact Me</button>
            </div>

            <div className="hero-vid-box">
              <video loop autoPlay muted plays-inline src="assets/hero-video.mp4" type='video/mp4'></video>
            </div>

            <div className="scroll-down"></div>
        </section>

      <section className='about'>
        <div className='about-content'>
            <h2 className='heading'>About <span className='gradient'>Me</span></h2>
            <p>
              I'm <span className='gradient'>Ayesha Khan</span> , a BBA(CA) 2nd year student with a strong passion for building things on the web.  <br></br>
              I specialize in the <span className='gradient'>MERN stack</span> (MongoDB, Express.js, React, Node,js) and have hands-on experience turning 
              ideas into real, working web applications. <br />
              I enjoy solving complex problems and writing clean, efficient code. <br />
              I am currently looking for opportunities to grow as a developer.
            </p>
        </div>

        <div class="about-img">
            <img src="assets/img.jpeg" alt="About Image" />
        </div>
      </section>



        
      
      </div>
    </>
  )
}
export default App
