import { useState } from 'react'
import './App.css'
import emailjs from '@emailjs/browser'
import { useRef } from 'react'
import Sidebar from './Sidebar';

function App() {

  const form = useRef();
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_pke2dad',
      'template_mwi01fb',
      form.current,
      'Tu_CrEFkLcrKL_AO5'
    ).then(() => {
      setSuccess(true);
      e.target.reset();
      setTimeout(() => setSuccess(false), 3000);
    }).catch((error) => {
      console.log(error);
    });
  };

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
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="box-icons">
            <a href="https://www.linkedin.com/in/ayeshakhan61996/"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="https://github.com/ayesha-khan-786"><i className="fa-brands fa-github"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
          </div>

          <Sidebar />

        </header>

        <div className='blackhole-box'>
            <video loop autoPlay muted playsInline src="assets/blackhole.mp4" type='video/mp4'></video>
        </div>

      {/* Home Section */}

        <section className='hero' id='home'>
            <div className="hero-info autoBlur">
              <div className="hero-info-title">
                <i className="fa-brands fa-sketch"></i>
                 &nbsp;Full-stack Developer Portfolio
              </div>
              <br />
              <h1>Providing <span className="gradient">the best</span> Project <span className="gradient">Experience</span></h1>
              <br />
              <p>I'm a Full-stack developer with Experience in website, Mobile and Software Development. Check out my projects and skills.</p>
        
              <button><i class="fa-solid fa-circle-user"></i>&nbsp; Contact Me</button>
            </div>

            <div className="hero-vid-box">
              <video className='autoBlur' loop autoPlay muted playsInline src="assets/hero-video.mp4" type='video/mp4'></video>
            </div>

            <div className="scroll-down"></div>
        </section>

       {/* About Section */}

      <section className='about' id="about">
        <div className='about-content'>
            <h2 className='heading autoDisplay'>About <span className='gradient'>Me</span></h2>
            <p>
              I'm <span className='gradient'>Ayesha Khan</span> , a BBA(CA) 2nd year student with a strong passion for building things on the web.  <br></br>
              I specialize in the <span className='gradient'>MERN stack</span> (MongoDB, Express.js, React, Node,js) and have hands-on experience turning 
              ideas into real, working web applications. <br />
              I enjoy solving complex problems and writing clean, efficient code. <br />
              I am currently looking for opportunities to grow as a developer.
            </p>
        </div>

        <div className="about-img">
            <img src="assets/myself.jpg" alt="About Image" />
        </div>
      </section>

     {/* Project Section */}

      <section className='my-projects' id='projects'>
          <h1 className='section-title autoDisplay'>My Projects 💻</h1>
          <div className='project-card'>
              <div className='project-img'>
                <img src="assets/todo.png"></img>
                {/* <div className="hover-sign"></div> */}
              </div>

              <div className="project-info fadeInRight">
                <h2><span className='gradient'>Todo</span> App</h2>
                
                <p>A clean and responsive task management Todo App built with HTML, CSS and JavaScript. Features include adding 
                  and deleting task.
                </p>

                <a href="https://ayesha-khan-786.github.io/todo-app">
                <button><i className="fa-solid fa-up-right-from-square"></i> &nbsp;Website</button></a>
              </div>
          </div>

          <div className='project-card'>
              <div className='project-img'>
                <img src="assets/wanderlust.png"></img>
              </div>

              <div className="project-info fadeInRight">
                <h2><span className='gradient'>Wanderlust</span> App</h2>
                
                <p>Full-Stack web application enabling end-to-end rental property management with robust CRUD operations.
                </p>

                <a href="https://wanderlust-project-9e7k.onrender.com/">
                <button><i className="fa-solid fa-up-right-from-square"></i> &nbsp;Website</button></a>
              </div>
          </div>
                
          <div className='project-card'>
              <div className='project-img'>
                <img src="assets/talkai.png"></img>
              </div>

              <div className="project-info fadeInRight">
                <h2><span className='gradient'>TalkAi</span> App</h2>
                
                <p>MERN based AI chatbot with secure authentication and Groq API integration. Deployed a fully responsive application on Render.
                </p>

                <a href="https://talkai-k24m.onrender.com/">
                <button><i className="fa-solid fa-up-right-from-square"></i> &nbsp;Website</button></a>
              </div>
          </div>

          <div className='project-card'>
              <div className='project-img'>
                <img src="assets/onestock.png"></img>
              </div>

              <div className="project-info fadeInRight">
                <h2><span className='gradient'>OneStock</span> App</h2>
                
                <p>Full-stack stock tranding platform with user authentication and dashboard flow
                </p>

                <a href=""><button><i className="fa-solid fa-up-right-from-square"></i> &nbsp;Website</button></a>
              </div>
          </div>
      </section>

       {/* Skill Section */}
       <section className='skills-section' id='skills'>
          <h1 className='section-title autoDisplay'>
              My Skills 🚀
          </h1>

          <div className="skills-box">
            <img className='skills-image' src="assets/digital-brain.png" alt="skills-image" />

            <div className="designer autoDisplay">
              <h2 className='gradient'>Designer &nbsp;<i className="fa-solid fa-laptop"></i></h2>
              <p>I am expertise in HTML, CSS, JavaScript, React, Node.js. My strength lies in blending aesthentics with 
                functionality to create seamless user experiences.
              </p>
            </div>

            <div className="coder autoDisplay">
              <h2 className='gradient'>Coder &nbsp;<i className="fa-solid fa-code"></i></h2>
              <p>
                I'm skilled in HTML, CSS, JavaScript and frameworks like React and Node.js. I also have experience with database management 
                using MongoDB.
              </p>
            </div>

            <div className="slider" reverse="true" style={{
              '--width' : '100px',
              '--height': '100px',
              '--quantity' : '9'
            }}>
              <div className="list">
                <div className="item" style={{'--position' : '1'}}> <img src="assets/21.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '2'}}> <img src="assets/2.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '3'}}> <img src="assets/11.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '4'}}> <img src="assets/12.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '5'}}> <img src="assets/10.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '6'}}> <img src="assets/6.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '7'}}> <img src="assets/7.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '8'}}> <img src="assets/15.png" alt="slider-image" /> </div>
                <div className="item" style={{'--position' : '9'}}> <img src="assets/16.webp" alt="slider-image" /> </div>
              </div>
            </div>
          </div>
       </section>
      
            {/* Contact Section */}
          <section className='contact-section' id='contact'>
              <h1 className='section-title autoDisplay'>Let's talk 💗</h1>

              <div className="social-box">
                <a href="#"><i className="fa-solid fa-phone"></i> +91 8*8*8*4*8*</a>
                <a href="#"><i className="fa-brands fa-telegram"></i> ayesha_khan_786</a>
                <a href="#"><i className="fa-brands fa-linkedin"></i> linkedin.com/in/ayeshakhan61996</a>

              <div className="social-icons">
                <a href="#"><i className="fa-brands fa-youtube"></i></a>
                <a href="#"><i className="fa-brands fa-facebook"></i></a>
                <a href="#"><i className="fa-brands fa-twitter"></i></a>
              </div>
              </div>     

              <div className="contact-box">
                <p>
                  Whether you are looking to build a new website, improve your existing platform, or bring a unique project to file. 
                  I'm here to help.
                </p>  
                
                <form ref={form} onSubmit={sendEmail}>
                  <p>Full Name</p>
                <input type="text" name="from_name" placeholder='Your Full Name'/>

                <p>Email Address</p>
                <input type="text" name="from_email" placeholder='Your Email'/>

                <p>Your Message</p>
                <input className='input-message' type="text" name="message" placeholder='Share Your Thoughts....'/>

                
                <button type='submit'><i className="fa-solid fa-arrow-right-from-bracket"></i> Send Message</button>
                </form>

                {success && (
                  <p style={{ color: 'lightgreen', marginTop: '10px', fontWeight: 'bold'}}>
                    Message Sent Successfully!
                  </p>
                )}

              </div>         
          
          </section>

          <footer>
            <h1>Copyright ©️ Ayesha, Made with 💖 by Ayesha Khan</h1>
          </footer>

      </div>
    </>
  )
}
export default App
