"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const msg = formData.get("message");

    const whatsappMessage = `*New Contact Form Message!* ✉️\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${msg}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    window.open(`https://wa.me/917780883029?text=${encodedMessage}`, '_blank');
  };
  return (
    <div style={{ minHeight: '100vh', paddingTop: '8rem', backgroundColor: 'var(--bg-dark)', color: 'var(--text-inverse)' }}>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '6rem' }}>
        <h1 style={{ fontFamily: 'var(--font-outfit)', fontSize: '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>Contact Us</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-outfit)', fontSize: '2rem', marginBottom: '1.5rem' }}>Get in Touch</h2>
            <p style={{ color: '#D0D0D0', marginBottom: '2rem', lineHeight: '1.6' }}>
              Have questions about an upcoming trek, need help with gear, or just want to say hi? We'd love to hear from you.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Mail size={24} color="var(--accent-gold)" />
                <span>hello@wannhike.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Phone size={24} color="var(--accent-gold)" />
                <span>+91 7780883029</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <MapPin size={24} color="var(--accent-gold)" />
                <span>Base Camp: Srinagar, Kashmir</span>
              </div>
            </div>
          </div>
          
          <div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input name="name" type="text" placeholder="Your Name" required style={{ padding: '1rem', borderRadius: '8px', border: 'none', backgroundColor: '#333', color: '#fff', fontSize: '1rem' }} />
              <input name="email" type="email" placeholder="Your Email" required style={{ padding: '1rem', borderRadius: '8px', border: 'none', backgroundColor: '#333', color: '#fff', fontSize: '1rem' }} />
              <textarea name="message" placeholder="Your Message" rows={5} required style={{ padding: '1rem', borderRadius: '8px', border: 'none', backgroundColor: '#333', color: '#fff', fontSize: '1rem', resize: 'vertical' }}></textarea>
              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
