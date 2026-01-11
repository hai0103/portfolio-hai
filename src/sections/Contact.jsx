import React, { useState } from 'react';
import { personalInfo } from '../data/personalInfo';
import { FaPaperPlane, FaMapMarkedAlt } from 'react-icons/fa';
import '../styles/components.css';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: '',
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
        // TODO: Add form submission logic here
        alert('Form submission functionality will be added. For now, please email directly to: ' + personalInfo.email);
        console.log('Form data:', formData);
    };

    return (
        <section className="contact-section fade-in">
            <h2 className="section-title">Contact</h2>

            {/* Map */}
            <div className="map-container">
                <div className="map-header">
                    <FaMapMarkedAlt className="map-icon" />
                    <h3>Location</h3>
                </div>
                <div className="map-embed">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238132.63916846623!2d105.6189045!3d21.0283334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab9bd9861ca1%3A0xe7887f7b72ca17a9!2sHanoi%2C%20Vietnam!5e0!3m2!1sen!2s!4v1234567890"
                        width="100%"
                        height="400"
                        style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Hanoi Location"
                    ></iframe>
                </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
                <h3 className="form-title">Contact Form</h3>
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                placeholder="Full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-12">
                            <input
                                type="text"
                                name="subject"
                                className="form-control"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-12">
                            <textarea
                                name="message"
                                className="form-control"
                                placeholder="Your Message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <div className="col-12">
                            <button type="submit" className="btn-primary">
                                <FaPaperPlane /> Send Message
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;
