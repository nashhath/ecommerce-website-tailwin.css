import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="contact-container">
      <div className="contact-hero">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email Us</h3>
            <p>support@electricstore.com</p>
            <p>sales@electricstore.com</p>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Call Us</h3>
            <p>+91 9876543210</p>
            <p>Mon-Fri: 9AM-6PM</p>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Visit Us</h3>
            <p>123 Tech Street</p>
            <p>Digital City, India 560001</p>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon">💬</div>
            <h3>Live Chat</h3>
            <p>Available 24/7</p>
            <button className="chat-btn">Start Chat</button>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Message</h2>
          <form onSubmit={handleSubmit}>
            <input 
              placeholder="Your Name" 
              value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
            />
            <input 
              placeholder="Your Email" 
              type="email" 
              value={form.email} 
              onChange={e => setForm({...form, email: e.target.value})} 
              required 
            />
            <textarea 
              placeholder="Your Message" 
              rows="5"
              value={form.message} 
              onChange={e => setForm({...form, message: e.target.value})} 
              required 
            />
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>

      <div className="map-section">
        <h2>Find Us</h2>
        <div className="map-placeholder">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800" alt="Store Location" />
          <div className="map-overlay">
            <h3>Electric Store</h3>
            <p>123 Tech Street, Digital City</p>
          </div>
        </div>
      </div>
    </div>
  )
}