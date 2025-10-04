import React, { useState, useEffect } from "react";
import "../style/ContactSection.css";
import monster from "../assets/monster.webp";
import { toast } from "react-toastify";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    prefix: "",
    phone: "",
    country: "",
    company: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) newErrors[key] = "Required";
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fill all required fields!");
      return;
    }

    console.log("📤 Form Data Sent to Backend:", formData);
    toast.success("Your message has been received!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      prefix: "",
      phone: "",
      country: "",
      company: "",
      description: "",
    });
    setErrors({});
    setShowModal(true); // Show the Calendly modal
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <div className="left-content">
          <h2>Contact Us</h2>
          <p>Have a project in mind?</p>
          <p>Tell us about it — then book a call with our team.</p>
        </div>
        <div className="left-image">
          <img src={monster} alt="Character" />
        </div>
      </div>

      <div className="contact-right">
        <h2>Let's Talk</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <div>
              <input name="firstName" type="text" placeholder="First Name" value={formData.firstName} onChange={handleChange} className={errors.firstName ? "error" : ""} />
              {errors.firstName && <span className="error-text">{errors.firstName}</span>}
            </div>
            <div>
              <input name="lastName" type="text" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className={errors.lastName ? "error" : ""} />
              {errors.lastName && <span className="error-text">{errors.lastName}</span>}
            </div>
          </div>

          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} className={errors.email ? "error" : ""} />
          {errors.email && <span className="error-text">{errors.email}</span>}

          <div className="input-row">
            <input name="prefix" type="text" placeholder="Prefix" value={formData.prefix} onChange={handleChange} className={errors.prefix ? "error" : ""} />
            <input name="phone" type="text" placeholder="Phone Number / WhatsApp" value={formData.phone} onChange={handleChange} className={errors.phone ? "error" : ""} />
          </div>

          <div className="input-row">
            <select name="country" value={formData.country} onChange={handleChange} className={errors.country ? "error" : ""}>
              <option value="">Country</option>
              <option>Pakistan</option>
              <option>USA</option>
              <option>UK</option>
            </select>
            <input name="company" type="text" placeholder="Company / Project name" value={formData.company} onChange={handleChange} className={errors.company ? "error" : ""} />
          </div>

          <textarea name="description" placeholder="Project description" rows={5} value={formData.description} onChange={handleChange} className={errors.description ? "error" : ""}></textarea>
          {errors.description && <span className="error-text">{errors.description}</span>}

          <button type="submit">Send Message & Book Call</button>
        </form>
      </div>

      {/* Calendly Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>✖</button>
            <iframe
              src="https://calendly.com/ventas-softcost/30min"
              width="100%"
              height="600"
              style={{ border: "none", borderRadius: "10px" }}
              title="Schedule Meeting"
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
