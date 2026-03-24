// src/components/strapi/StrapiContactForm.tsx
import React, { useState } from 'react';
import { submitContactForm, ContactFormData } from '@/lib/strapi';
import './StrapiContactForm.css';

const StrapiContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<{success: boolean, message: string} | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitContactForm(formData);
      setSubmitStatus({ success: true, message: 'Thank you for your message! We will get back to you soon.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus({ success: false, message: 'There was an error submitting your message. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="strapi-contact-form-container">
      <h2>Contact Us</h2>
      {submitStatus && (
        <div className={`strapi-alert ${submitStatus.success ? 'strapi-alert-success' : 'strapi-alert-danger'}`}>
          {submitStatus.message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="strapi-contact-form">
        <div className="strapi-form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="strapi-form-input"
          />
        </div>
        <div className="strapi-form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="strapi-form-input"
          />
        </div>
        <div className="strapi-form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="strapi-form-textarea"
          ></textarea>
        </div>
        <button type="submit" disabled={isSubmitting} className="strapi-submit-button">
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default StrapiContactForm;