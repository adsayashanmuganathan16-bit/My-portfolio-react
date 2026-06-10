import { useEffect, useState } from 'react'
import profileImage from '../../assets/profile.png'
import './Hero.css'

const roles = ['Full Stack Developer', 'Frontend Developer', 'Backend Developer']

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const speed = isDeleting ? 50 : 100
    const delay = !isDeleting && charIndex === currentRole.length ? 1500 : speed

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setCharIndex(charIndex + 1)
      } else if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true)
      } else if (isDeleting && charIndex > 0) {
        setCharIndex(charIndex - 1)
      } else {
        setIsDeleting(false)
        setRoleIndex((roleIndex + 1) % roles.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hello">Hello, I'm</p>
        <h1 className="name">Adsaya <span>Shanmuganathan</span></h1>
        <div className="typing-container">
          <span>{roles[roleIndex].substring(0, charIndex)}</span>
          <span className="cursor">|</span>
        </div>
        <div className="hero-social">
          <a href="https://github.com/adsayashanmuganathan16-bit" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/adsaya-shanmuganathan-5084243ba/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
        </div>
        <div className="hero-buttons">
          <a href="#contact" className="talk-btn">Let's Talk</a>
          <a href="/Adsaya-CV.pdf" download className="download-btn">Download CV</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="profile-wrapper">
          <img src={profileImage} className="profile-img" alt="Adsaya" />
        </div>
      </div>
    </section>
  )
}

export default Hero
