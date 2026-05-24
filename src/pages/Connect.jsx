import { useState } from 'react'
import './Connect.css'

export default function Connect() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const socialLinks = [
    {
      id: 1,
      name: 'Instagram',
      url: 'https://www.instagram.com/sarc_iitb/',
      icon: '📷',
    },
    {
      id: 2,
      name: 'Facebook',
      url: 'https://www.facebook.com/SARC.IITB/',
      icon: '👥',
    },
    {
      id: 3,
      name: 'YouTube',
      url: 'https://www.youtube.com/c/SARCIITBombay',
      icon: '🎥',
    },
    {
      id: 4,
      name: 'LinkedIn',
      url: 'https://in.linkedin.com/company/sarc-iitbombay',
      icon: '💼',
    },
  ]

  return (
    <div className="connect-page">
      <section className="connect-hero">
        <div className="connect-hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Connect with SARC today.</p>
        </div>
      </section>

      <section className="connect-section">
        <div className="connect-container">
          <div className="connect-form-wrapper">
            <h2>Send Us a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Send Message
              </button>

              {submitted && <div className="success-message">✓ Message sent successfully!</div>}
            </form>
          </div>

          <div className="connect-info-wrapper">
            <div className="info-card">
              <h3>Contact Information</h3>
              <p>
                <strong>Email:</strong> <a href="mailto:contact@sarc.in">contact@sarc.in</a>
              </p>
              <p>
                <strong>Phone:</strong> <a href="tel:+910000000000">+91 00000 00000</a>
              </p>
              <p>
                <strong>Address:</strong> Student Alumni Relations Cell, Campus, University
              </p>
            </div>

            <div className="social-links-wrapper">
              <h3>Follow Us</h3>
              <p className="social-intro">Connect with us on social media for updates and insights.</p>
              <div className="social-links">
                {socialLinks.map((link) => (
                  <div key={link.id} className="social-link-item">
                    <span className="social-icon">{link.icon}</span>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="social-link">
                      {link.name}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
