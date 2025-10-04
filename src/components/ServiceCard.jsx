import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ServiceCard = ({ service, delay }) => {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { amount: 0.4 });

  return (
    <motion.div
      className="card-block"
      ref={cardRef}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={cardInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="card-icons">
        {service.icons.map((item, i) => (
          <span className="icon" key={i} title={item.name}>
            {item.icon}
          </span>
        ))}
      </div>
      <motion.div
  className="service-card"
  whileHover={{ scale: 1.03 }}
  transition={{ type: "spring", stiffness: 300 }}
>
        <h3>
          {service.title} <br />
          <span>{service.subtitle}</span>
        </h3>
        <p className="command-line"><span>→~/SoftCost.Dev</span> {service.command}</p>
        {service.points.map((point, idx) => (
          <p className="command-lines" key={idx}>{point}</p>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ServiceCard;
