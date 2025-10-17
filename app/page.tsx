'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [primaryColor, setPrimaryColor] = useState('#6C63FF')

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme')
    const savedColor = localStorage.getItem('primaryColor')
    
    if (savedTheme === 'dark') {
      setIsDarkMode(true)
      document.documentElement.setAttribute('data-theme', 'dark')
    }
    
    if (savedColor) {
      setPrimaryColor(savedColor)
      document.documentElement.style.setProperty('--primary-color', savedColor)
    }
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    
    if (newTheme) {
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem('theme', 'light')
    }
  }

  const changePrimaryColor = (color: string) => {
    setPrimaryColor(color)
    document.documentElement.style.setProperty('--primary-color', color)
    localStorage.setItem('primaryColor', color)
  }

  const handleWelcomeClick = () => {
    alert('Hello! 👋 Thanks for visiting my digital business card!')
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your message! I\'ll get back to you soon.')
    // Reset form
    const form = e.target as HTMLFormElement
    form.reset()
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">CMS</div>
        <button 
          className="nav-toggle" 
          onClick={toggleMenu}
          aria-label="toggle navigation"
        >
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
        </button>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
          <li><a href="#experience" onClick={() => scrollToSection('experience')}>Experience</a></li>
          <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
        </ul>
      </nav>

      {/* Main Card */}
      <main className="card" id="home">
        <img 
          className="avatar" 
          src="/cristine.jpg" 
          alt="Profile picture of Cristine"
        />
        
        <div className="card-content">
          <div className="name-container">
            <h1 className="name">Cristine Mariel Sabado</h1>
          </div>
          <p className="title">Marketing Committee at AWS Learning Club Gordon College</p>
          <p className="location">Subic, Zambales, Philippines • 20 y/o</p>
          
          <div className="interests">
            <span className="interest-tag">#CloudComputing</span>
            <span className="interest-tag">#DigitalMarketing</span>
            <span className="interest-tag">#ContentCreation</span>
          </div>
          
          <p>
            Hi! I'm 20 years old, always eager to explore new horizons As part of the Marketing Committee 
            at the AWS Learning Club, I've been building my skills not just in tech, but also in connecting 
            with people and sharing impactful ideas. I'm passionate about continuous learning and believe 
            that growth never stops
          </p>
          
          <p className="quote">- It's Always Day One :)</p>
          
          <div className="links">
            <a 
              href="https://www.linkedin.com/in/cristine-sabado-7a43a3371" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link"
            >
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
            <a 
              href="https://github.com/Cristineddd" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link"
            >
              <i className="fab fa-github"></i> GitHub
            </a>
            <a 
              href="https://www.facebook.com/cristxneeeee/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link"
            >
              <i className="fab fa-facebook"></i> Facebook
            </a>
            <a 
              href="mailto:Cristine@s7mediaworks.com" 
              className="link"
            >
              <i className="fas fa-envelope"></i> Email
            </a>
          </div>

          <div className="actions">
            <button 
              id="welcomeBtn" 
              className="welcome-btn"
              onClick={handleWelcomeClick}
            >
              Say hello! 👋
            </button>
          </div>

          <div className="color-palette">
            {['#6C63FF', '#FF6B6B', '#4ECDC4', '#FF9F43', '#9B59B6', '#2ecc71'].map((color) => (
              <div
                key={color}
                className="color-option"
                style={{ backgroundColor: color }}
                onClick={() => changePrimaryColor(color)}
              />
            ))}
          </div>

          {/* Experience Section */}
          <div className="more-about" id="experience">
            <div className="experience-section">
              <h2>Work Experience</h2>
              <div className="about-section">
                <h3><i className="fas fa-briefcase"></i> S7 Media Works</h3>
                <p><strong>Channel Development & Assistant</strong> (Work From Home)</p>
                <br />
                <p>• Specializing in channel development and management for digital content platforms</p>
                <p>• Assisting in content strategy and channel growth initiatives</p>
                <p>• Collaborating with creative teams to optimize content performance</p>
              </div>
            </div>
            
            <div className="experience-section">
              <h2>Organization Experience</h2>
              <div className="about-section">
                <h3><i className="fas fa-users"></i> AWS Learning Club Gordon College</h3>
                <p><strong>Marketing Committee Member & Social Media Manager</strong> (2025 - Present)</p>
                <br />
                <p>• Develop and implement social media strategies to increase engagement</p>
                <p>• Contribute to marketing strategies and promotional activities</p>
                <p>• Assist in organizing tech-related events and workshops</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2>Contact Me</h2>
          <form id="contactForm" className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Your Name" 
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="Your Email" 
                required 
              />
            </div>
            <div className="form-group">
              <textarea 
                id="message" 
                name="message" 
                placeholder="Your Message" 
                required 
              />
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Theme Toggle */}
      <div 
        id="theme-toggle" 
        className="theme-toggle"
        onClick={toggleTheme}
      >
        <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
      </div>
    </>
  )
}