import React, { useRef } from 'react';
import '../style/Services.css';
import { portfolioData, BigPortfolioCard } from '../assets/data/portfolioData';
import { motion, useInView } from 'framer-motion';
import PortfolioCard from './PortfolioCard';

const Portfolio = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    amount: 0.2,
    once: true, 
  });

  return (
    <motion.div
      className="services-section"
      ref={sectionRef}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
     
      <div className="services-header">
        <h2 className="section-title">Portfolio</h2>
        <p className="section-subtitle">
          A showcase of some of the real-world projects I've worked on — from idea to execution.
        </p>
      </div>

      <div className="cards-wrapper">
        {portfolioData.map((item, index) => (
          <PortfolioCard key={index} data={item} delay={index * 0.2} />
        ))}
      </div>

      <motion.div
        className="card-block big-card"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        whileHover={{ scale: 1.03 }}
      >
        <div className="card-icons">
          {BigPortfolioCard.icons.map((item, i) => (
            <span className="icon" key={i} title={item.name}>{item.icon}</span>
          ))}
        </div>
        <div className="service-card">
          <h3>{BigPortfolioCard.title}</h3>
          <p className="command-line">
            <span>→~/Projects</span> {BigPortfolioCard.command}
          </p>
          {BigPortfolioCard.points.map((point, idx) => (
            <p className="command-lines" key={idx}>{point}</p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Portfolio;
