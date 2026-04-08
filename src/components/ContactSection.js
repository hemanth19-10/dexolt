import React, { useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const { name, email, phone, message } = formData;
    
    if (!name || !email || !message) {
      alert("Please fill all required fields!");
      return;
    }
    
    // Format the message for WhatsApp
    let whatsappMessage = "📧 *NEW MESSAGE FROM WEBSITE* 📧\n\n";
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n";
    whatsappMessage += "*CUSTOMER DETAILS*\n";
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n";
    whatsappMessage += `👤 *Name:* ${name}\n`;
    whatsappMessage += `📧 *Email:* ${email}\n`;
    whatsappMessage += `📞 *Phone:* ${phone || 'Not provided'}\n\n`;
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n";
    whatsappMessage += "*MESSAGE*\n";
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n";
    whatsappMessage += `${message}\n\n`;
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n";
    whatsappMessage += `📅 *Date:* ${new Date().toLocaleString()}\n`;
    whatsappMessage += "━━━━━━━━━━━━━━━━━━━━━\n\n";
    whatsappMessage += "_This message was sent from Dexlot website contact form._";
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Your business WhatsApp number (without + symbol)
    const businessWhatsApp = "919456656789"; // Replace with your WhatsApp number
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${businessWhatsApp}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    
    // Show success message
    setTimeout(() => {
      alert("✓ Message prepared!\n\nYour message has been prepared for WhatsApp.\n\nPlease click SEND in WhatsApp to complete.");
    }, 500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>Have questions? We're here to help you 24/7</p>
        </div>
        
        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div className="info-content">
                <h3>Phone Number</h3>
                <p>+91 94566 56789</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">💬</div>
              <div className="info-content">
                <h3>WhatsApp</h3>
                <p>+91 94566 56789</p>
                <p>Available 24/7</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📧</div>
              <div className="info-content">
                <h3>Email</h3>
                <p>bd.dexolt@gmail.com</p>
              </div>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div className="info-content">
                <h3>Address</h3>
                <p>2-22, Kukatpally ,Medchal</p>
                <p>Malkajgiri, Hyderabad - 500045 </p>
                <p>India</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h3>Send us a message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Your Phone Number" 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <textarea 
                  name="message"
                  rows="4" 
                  placeholder="Your Message" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="send-message-btn">
                Send Message 💬
              </button>
            </form>
          </div>
        </div>
        
        <div className="business-hours">
          <h3>Business Hours</h3>
          <div className="hours-grid">
            <div className="hour-item">
              <span>Monday - Friday:</span>
              <strong>9:00 AM - 7:00 PM</strong>
            </div>
            <div className="hour-item">
              <span>Saturday:</span>
              <strong>10:00 AM - 5:00 PM</strong>
            </div>
            <div className="hour-item">
              <span>Sunday:</span>
              <strong>Closed (Orders via WhatsApp)</strong>
            </div>
          </div>
        </div>
        
        <div className="map-container">
          <iframe
            title="Business Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.0!2d78.3989!3d17.4841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f5b6b6b7%3A0x2b8e5c5e5c5e5c5e!2sKukatpally%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;