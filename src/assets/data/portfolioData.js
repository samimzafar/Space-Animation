import { SiNextdotjs, SiFirebase, SiReact } from 'react-icons/si';

export const portfolioData = [
  {
    title: "Smart Security Gate",
    subtitle: "Final Year Project",
    command: "$ Face Detection + IoT",
    points: [
      "Used ESP32-CAM + Firebase.",
      "Face recognition controls smart lock.",
      "Deployed to cloud with real-time DB."
    ],
    icons: [ { icon: <SiFirebase />, name: "Firebase" }, { icon: <SiReact />, name: "React" } ]
  },
  {
    title: "Flipping Book App",
    subtitle: "Web App",
    command: "$ Upload & Flip Books",
    points: [
      "React frontend with React Flipbook.",
      "MERN stack file upload system.",
      "Clean UI and PDF preview support."
    ],
    icons: [ { icon: <SiReact />, name: "React" }, { icon: <SiNextdotjs />, name: "Next.js" } ]
  }
];

export const BigPortfolioCard = {
  title: "Fullstack Agency Project",
  command: "$ Build, Animate & Deploy",
  points: [
    "Developed agency site with modern animations.",
    "Used React, GSAP, Framer Motion.",
    "Deployed via Vercel with responsive layout."
  ],
  icons: [ { icon: <SiReact />, name: "React" }, { icon: <SiNextdotjs />, name: "Next.js" } ]
};
