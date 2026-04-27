import React from 'react'
import { Link } from 'react-router-dom'

const Header: React.FC = () => {
  return (
    <header className="hero-header">
      <img 
        src="/assets/me/adikul_main.jpeg" 
        alt="Aditya Kulkarni" 
        className="hero-profile-image"
      />
      <h1 className="hero-title">Hey, I'm Aditya Kulkarni.</h1>
      <div className="hero-about">
        <p>
          I'm a Computer Science Graduate student at UIUC, focused on Distributed Systems, Machine Learning, and Large-Scale Data Engineering.


        </p>
        <p>
        I've previously worked at: NASA Jet Propulsion Laboratory (ML & exoplanet research), L3Cube (multilingual NLP & STEM automation), and Periwinkle Technologies (computer vision & ML pipelines).

        </p>
        <p>
        I am innately passionate about building scalable backend systems, intelligent ML-driven applications, and distributed systems. I'm looking forward to New Grad Software Engineering roles in backend, distributed systems, ML engineering, and cloud infrastructure. 
        </p>
        <p>
          Reach me at <a href="mailto:aak14@illinois.edu">aak14 [at] illinois [dot] edu</a> or <a href="mailto:adityakulkarni2501@gmail.com">adityakulkarni2501 [at] gmail [dot] com</a>.
        </p>
        <p>
          Citizenship - United States of America.
        </p>
      </div>
      <div className="hero-social-row">
        <a href="/AdityaKulkarni_Resume_SWE.pdf" aria-label="CV" className="hero-social-icon" target="_blank" rel="noopener noreferrer"><i className="fa-regular fa-file-lines"></i></a>
        {/* <a href="#" aria-label="Scholar" className="hero-social-icon"><i className="fa-solid fa-graduation-cap"></i></a> */}
        <a href="https://github.com/AdIKuL12" aria-label="GitHub" className="hero-social-icon" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i></a>
        <a href="https://www.linkedin.com/in/adi-kul12/" aria-label="LinkedIn" className="hero-social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
        {/* <Link to="/blog" className="blog-btn-inline">thoughts <i className="fa-solid fa-chevron-right" style={{paddingLeft:"0.5rem"}}></i></Link> */}
      </div>
      {/* <div className="hero-actions">
        <a href="#" className="hero-btn">Notes</a>
        <a href="#" className="hero-btn hero-btn-outline" target="_blank" rel="noopener noreferrer">Research <span style={{fontSize: '1em'}}>&#8599;</span></a>
      </div> */}
    </header>
  )
}

export default Header 