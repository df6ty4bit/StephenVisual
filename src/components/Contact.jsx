import React, { useState } from "react";
import "./Contact.css";

const CONTACT_EMAIL = "stephengodwin895@gmail.com";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const body = [
      `Name: ${formData.name}`,
      `Reply email: ${formData.email}`,
      "",
      formData.message,
    ].join("\n");
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section className="contact-section">
      <h2>Let’s talk about your story.</h2>
      <p>Have a celebration, portrait session or creative project in mind? Tell us a little about it and let’s make something meaningful.</p>
      <div className="contact-info">
        <p><strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p><strong>Phone:</strong> <a href="tel:+2349016173170">+234 901 617 3170</a></p>
        <p><strong>Location:</strong> Nigeria</p>
        <p><strong>Hours:</strong> Monday – Saturday · 9:00 AM – 6:00 PM WAT</p>
      </div>
      <div className="contact-form">
        <h3>Start an enquiry</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="subject">What are we creating?</label>
            <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="message">Tell us about it</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="5" required />
          </div>
          <button type="submit">Continue by email ↗</button>
          <p className="form-note">Your email app will open with your enquiry ready to send. Nothing is submitted from this website.</p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
