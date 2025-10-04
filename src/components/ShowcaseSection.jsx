import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../style/ShowcaseSection.css";

const ShowcaseSection = ({ title, logo, image, description, stats, tech, direction }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], [150, -450]);

  const isReverse = direction === "left";

  return (
    <section className={`showcase-section ${isReverse ? "reverse" : ""}`} ref={ref}>
      {/* Image Side */}
      <div className="image-side">
        <motion.img src={image} alt="mockup" className="phone-img" style={{ y }} />
      </div>

      {/* Content Side */}
      <div className="content-side">
        <h3 className="text">{title}</h3>
        <img src={logo} alt="logo" className="hifive-logo" />

        <div className="tech-icons">
          {tech.map((icon, idx) => (
            <span key={idx} className="icon">{icon}</span>
          ))}
        </div>

        {description.map((para, i) => (
          <p key={i} className="desc">{para}</p>
        ))}

        <div className="stats">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <h2>{s.value}</h2>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
