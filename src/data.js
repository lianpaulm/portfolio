import {
  FaRegEnvelope,
  FaEnvelope,
  FaGithub,
  FaPhoneAlt,
  FaSass,
} from 'react-icons/fa';
import { MdArrowRight, MdLocationOn } from 'react-icons/md';
import {
  SiCss3,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiReact,
  SiRedux,
  SiSass,
  SiStyledcomponents,
} from 'react-icons/si';

export const navLinks = [
  {
    id: 1,
    url: 'home',
    text: 'home',
  },
  {
    id: 2,
    url: 'projects',
    text: 'projects',
  },
  {
    id: 3,
    url: 'about',
    text: 'about',
  },
  {
    id: 4,
    url: 'contact',
    text: 'contact',
  },
];

export const socialLinks = [
  {
    id: 1,
    url: 'https://github.com/lianpaulm',
    text: 'github',
    icon: <FaGithub />,
  },
  {
    id: 2,
    url: 'mailto: lianpaulmolo08@gmail.com',
    text: 'email',
    icon: <FaRegEnvelope />,
  },
];

export const projects = [
  {
    id: 1,
    subtitle: 'Ecommerce Website',
    title: 'BakedbyLey',
    description:
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track.',
    technologies: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    links: {
      live: 'https://bakedbyley.vercel.app/',
      github: 'https://github.com/lianpaulm/bakedbyley-capstone-project',
    },
    image: '/images/thumbnail1.png',
  },
  {
    id: 2,
    subtitle: 'API Connected Web App',
    title: 'Entertainment',
    description:
      'An entertainment web app built with Next.js and Styled Components that allows users to search for movies and tv shows as well as viewing relevant information.',
    technologies: ['NextJS', 'Styled Components', 'TMDB API', 'SWR'],
    links: {
      live: 'https://lp-entertainment.vercel.app/',
      github: 'https://github.com/lianpaulm/entertainment-web-app',
    },
    image: '/images/thumbnail2.png',
  },
];

export const skills = {
  language: ['Javascript (ES6+)', 'HTML', 'CSS/SASS'],
  libraries: ['React', 'Redux', 'NextJS', 'Styled Components'],
  tools: ['Git & Github', 'MongoDB', 'Figma'],
  experience: ['Redux', 'Node.js', 'Express', 'MongoDB'],
  icon: <MdArrowRight />,
};

export const expertise = [
  {
    text: 'JavaScript',
    icon: <SiJavascript />,
  },
  {
    text: 'ReactJS',
    icon: <SiReact />,
  },
  {
    text: 'Redux',
    icon: <SiRedux />,
  },
  {
    text: 'Next.js',
    icon: <SiNextdotjs />,
  },
  {
    text: 'HTML5',
    icon: <SiHtml5 />,
  },
  {
    text: 'CSS3',
    icon: <SiCss3 />,
  },
  {
    text: 'SASS',
    icon: <FaSass />,
  },
  {
    text: 'Styled Components',
    icon: <SiStyledcomponents />,
  },
  {
    text: 'Git',
    icon: <SiGit />,
  },
  {
    text: 'Figma',
    icon: <SiFigma />,
  },
  {
    text: 'MongoDB',
    icon: <SiMongodb />,
  },
];

export const contactInfo = [
  {
    text: 'lianpaul.molo@gmail.com',
    icon: <FaEnvelope />,
  },
  {
    text: '0965-671-6385',
    icon: <FaPhoneAlt />,
  },
  {
    text: 'Block 16 Lot 36 Saint Paul St. San Rafael 4, San Jose Del Monte City, Bulacan',
    icon: <MdLocationOn />,
  },
];
