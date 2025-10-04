import React, { useRef, useEffect } from 'react';
import '../style/Services.css';
import { servicesData, ServiceCards } from '../assets/data/servicesData';
import { motion, useInView, useAnimation } from 'framer-motion';
import ServiceCard from './ServiceCard';

const Services = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.2 });

  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0, scale: 1 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      className="services-section"
      id="servicesSection"
      ref={sectionRef}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
        viewport={{ once: true }}
      animate={controls}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="services-header">
        <h2 className="section-title">Services</h2>
        <p className="section-subtitle">
        We work closely with you to <strong>design</strong> , <strong>build</strong> , and <strong>grow</strong> digital products that make a difference, whether you're just starting or scaling up
        </p>
      </div>

      <div className="cards-wrapper">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} delay={index * 0.2} />
        ))}
      </div>

      <motion.div
        className="card-block big-card"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.03 }}
      >
        <div className="card-icons">
          {ServiceCards.icons.map((item, i) => (
            <span className="icon" key={i} title={item.name}>{item.icon}</span>
          ))}
        </div>
        <div className="service-card">
          <h3>{ServiceCards.title}</h3>
          <p className="command-line"><span>→~/SoftCost.Dev</span> {ServiceCards.command}</p>
          {ServiceCards.points.map((point, idx) => (
            <p className="command-lines" key={idx}>{point}</p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
