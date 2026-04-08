import React from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const message = "Hi! I'm interested in your cleaning products. Can you help me?";
    const whatsappUrl = `https://wa.me/9456656789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button className="whatsapp-float" onClick={handleWhatsAppClick}>
      <span className="whatsapp-icon">💬</span>
      <span className="whatsapp-text">Chat with us</span>
    </button>
  );
};

export default WhatsAppButton;