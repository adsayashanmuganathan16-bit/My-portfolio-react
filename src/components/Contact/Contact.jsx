import './Contact.css'

function Contact() {
  return (
    <section className="card" id="contact">
      <p className="contact-title">CONTACT</p>
      <h2 className="contact-heading">Get in touch.</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Details</h3>
          <div className="info-box">
            <p className="info-title">Phone</p>
            <p className="info-text">+94 761132154</p>
          </div>
          <div className="info-box">
            <p className="info-title">Address</p>
            <p className="info-text">
              No-57 D-8, <br />
              Uruththirapuram, <br />
              Kilinochchi.
            </p>
          </div>
          <div className="social-icons">
            <a href="https://github.com/adsayashanmuganathan16-bit" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/adsaya-shanmuganathan-5084243ba/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin-in"></i></a>
            <a href="mailto:adsayashanmuganathan16@gmail.com"><i className="fas fa-envelope"></i></a>
          </div>
        </div>

        <div className="contact-form">
          <form action="https://formspree.io/f/mvzlvbyn" method="POST">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="text" name="subject" placeholder="Subject" />
            <textarea name="message" rows="6" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
