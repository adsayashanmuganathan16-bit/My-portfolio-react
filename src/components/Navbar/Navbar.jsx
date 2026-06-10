import { useEffect, useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav id="navbar" className={sticky ? 'sticky' : ''}>
      <div className="logo">//<span>Adsaya//</span></div>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Tech Stack</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
