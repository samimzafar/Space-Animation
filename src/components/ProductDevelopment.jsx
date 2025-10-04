import React, { useEffect } from "react";
import "../style/ProductDevelopment.css";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ProductDevCards from "../assets/data/ProductDevCards";

const ProductDevelopment = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 140,
        damping: 10,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 10,
      },
    },
  };

  return (
    <section className="product-development" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <h2>
              Why <span className="gradient-text">Choose Us</span>
        </h2>
        <p className="subtitle">
          We use a <strong>3 step process to improve the chances of success of your startup</strong>,
          ensuring not only the software is Awesome but also your Product Strategy, Design and Scaling.
        </p>

        <div className="labs">
          {ProductDevCards.map((card, index) => (
            <motion.div
              className="lab-card"
              key={index}
              variants={cardVariants}
              initial="hidden"
              animate={controls}
            >
              <h3>{card.title}</h3>
              <ul>
                {card.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProductDevelopment;
