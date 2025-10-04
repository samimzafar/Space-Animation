import { FaAndroid, FaApple } from 'react-icons/fa';
import { SiReact, SiNextdotjs, SiTailwindcss } from 'react-icons/si';

export const servicesData = [
  {
    title: 'Mobile Apps',
    subtitle: 'Developement',
    command: '$ Need an Android or IOS app?',
    points: [
      'We create mobile apps that are simple to use, stable, and built to perform.',
      'Android or iOS, we shape every detail around your idea and your users.'
    ],
    icons: [
      { icon: <SiReact />, name: 'React Native' },
      { icon: <FaAndroid />, name: 'Android' },
      { icon: <FaApple />, name: 'iOS' }
    ]
  },
  {
    title: 'Web Apps',
    subtitle: 'Developement',
    command: '$ Thinking about web-Apps ?',
    points: [
      'From small tools to full platforms, we build web apps that help your business run smoother.',
      'Everything is custom-made to match your workflow, not the other way around.'
    ],
    icons: [
      { icon: <SiReact />, name: 'ReactJS' },
      { icon: <SiNextdotjs />, name: 'Next.js' },
      { icon: <SiTailwindcss />, name: 'Tailwind CSS' }
    ]
  },
    {
    title: 'AI',
    subtitle: 'Solutions',
    command: '$ Want to explore AI for your business?',
    points: [
      'We make AI feel simple.',
      'Whether it’s automating tasks or adding smart features, we focus on building solutions that save time and bring real value to your business.'
    ],
    icons: [
      { icon: <SiReact />, name: 'React Native' },
      { icon: <FaAndroid />, name: 'Android' },
      { icon: <FaApple />, name: 'iOS' }
    ]
  },
  {
    title: 'API',
    subtitle: 'Developement',
    command: '$ Need your systems to talk to each other?',
    points: [
      'We build APIs that keep your systems talking to each other safely and reliably.',
      'It’s all about making your tech work together, without the stress.'
    ],
    icons: [
      { icon: <SiReact />, name: 'ReactJS' },
      { icon: <SiNextdotjs />, name: 'Next.js' },
      { icon: <SiTailwindcss />, name: 'Tailwind CSS' }
    ]
  },
  
];

export const ServiceCards = {
  icons: [
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <SiReact />, name: "React" },
      { icon: <FaAndroid />, name: 'Android' },
      { icon: <FaApple />, name: 'iOS' }
  ],
  title: "Dedicated Teams",
  command: "Unleash the power of technology in Argentina",
  points: [
    "Home to a thriving ecosystem of unicorn companies with world-class research and development facilities. These companies serve as a training ground for world-class developers, fostering a pool of talent prepared to face global challenges and take advantage of high-paying job opportunities in the international market.",
  ],
};
