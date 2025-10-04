import phone1 from "../../assets/hifive.webp";
import phone2 from "../../assets/mockup-2-solo-paddle.webp";
import page from "../../assets/page.webp";
import hifive from "../../assets/hifeve-color.svg";
import mi from "../../assets/mi-padel-color.svg";
import shopery from "../../assets/shopery.svg";

import { SiReact, SiTailwindcss, SiAmazonapigateway } from "react-icons/si";
import { FaAndroid, FaApple } from "react-icons/fa";

export const showcaseSections = [
  {
    title: "Who We Are",
    logo: hifive,
    image: phone1,
    direction: "left",
    tech: [<SiReact />, <SiTailwindcss />, <FaAndroid />, <SiAmazonapigateway />],
    description: [
      "Your tech partner for smart, scalable digital solutions.",

        "We’re a team of developers, designers, and engineers who care about building useful, working products.From startups to growing companies, we help turn ideas into clean, reliable apps. We blieve in simple processes, clear goals, and honest communication.",
    ],
    stats: [
      { value: "100%", label: "FOCUSED ON QUALITY" },
      { value: "50%", label: "FEWER DEVELOPMENT DELAYS" },
      { value: "100%", label: "HONEST PROCESS & SUPPORT" },
    ],
  },
  {
    title: "HOW WE WORK",
    logo: mi,
    image: phone2,
    direction: "right",
    tech: [<SiReact />, <FaApple />, <SiTailwindcss />, <SiAmazonapigateway />],
    description: [
      "We follow a simple process, from first idea to final launch, that keeps you in the loop and your project on track.",

        "Each step is focused on clarity, speed, and delivering what matters.",
    ],
    stats: [
      { value: "100%", label: "CLEAR PROCESS" },
      { value: "50%", label: "LESS PROJECT RISK" },
      { value: "100%", label: "ON-TIME DELIVERY" },
    ],
  },{
    title: "Dedicated teams",
    logo: shopery,
    image: page,
    direction: "left",
    tech: [<SiReact />, <FaApple />, <SiTailwindcss />, <SiAmazonapigateway />],
    description: [
      "Shopery, our successful partner from Spain, is an innovative SaaS marketplace that provides comprehensive solutions for B2B and B2C markets. We collaborate closely with them through our dedicated teams, with an exclusive team under the supervision of our PM (Project Manager) and tech leader.",
    ],
    stats: [
    ],
  },
];
