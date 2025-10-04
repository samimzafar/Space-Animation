// src/components/AnimatedDots.jsx
import React, { useEffect } from "react";
import "../style/AnimatedDots.css";

const AnimatedDots = () => {
  useEffect(() => {
    const container = document.querySelector(".dots-container");
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 250; i++) {
      const dot = document.createElement("div");
      dot.className = "dot";

      const size = Math.random() * 2 + 1; 
      const left = Math.random() * 100; 
      const duration = Math.random() * 8 + 5; 
      const delay = Math.random() * 5; 

      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${left}%`;
      dot.style.animationDuration = `${duration}s`;
      dot.style.animationDelay = `${delay}s`;
      dot.style.backgroundColor = "rgba(255, 255, 255, 0.7)";

      container.appendChild(dot);
    }
  }, []);

  return <div className="dots-container"></div>;
};

export default AnimatedDots;
