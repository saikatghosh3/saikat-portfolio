
import { Project } from '../types';
import image20 from '../assets/apexfootball.png';
import image21 from '../assets/sikkhadan.png';
import image22 from '../assets/smartHisab.png';
import image23 from '../assets/typely.png';
import image24 from '../assets/corruptionbd24.png';
import image25 from '../assets/zilian.png';;
export const designProjects: Project[] = [
  {
    slug: "typely",
    title: "Typely Application",
    description: "Browser-based typing practice with timed sprints, accuracy feedback, and locally stored progress.",
    technologies: ["React", "TypeScript", "Animations", "Tailwind CSS"],
    imageUrl: image23,
    liveUrl: "https://typely-application.netlify.app/",
  },
  {
    slug: "smart-hisab",
    title: "Smart Hisab",
    description: "A small-business ledger for tracking customer balances, paid and due transactions, and reminder activity.",
    technologies: ["React", "Tailwind css", "TypeScript", "vite"],
    imageUrl: image22,
    liveUrl: "https://smart-bulksms-project.netlify.app/",
    githubUrl: "https://github.com/saikatghosh3/smart-hisab",
  },
  {
    slug: "sikkha-daan",
    title: "Sikkha Daan",
    description: "An education-themed landing page presented as a responsive React experience.",
    technologies: ["React", "Gsap", "Tailwind css", "TypeScript", "vite"],
    imageUrl: image21,
    liveUrl: "https://sikkha-daan-app.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/sikkha-daan-app",
  },
  {
    slug: "apex-football",
    title: "Apex Football",
    description: "A football league hub for fixtures, standings, club profiles, and player rankings.",
    technologies: ["Next.js", "Tailwind css", "TypeScript"],
    imageUrl: image20,
    liveUrl: "https://tournament-website-phi.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/tournament-website",
  },
  {
    slug: "corruption-newsbd24",
    title: "Corruption News BD24",
    description: "A Bengali news publication layout for investigations, articles, topic categories, and video reports.",
    technologies: ["Next.js", "Tailwind css", "TypeScript"],
    imageUrl: image24,
    liveUrl: "https://corruption-newsbd24.netlify.app/",
    githubUrl: "https://github.com/saikatghosh3/corruptionNews-website",
  },
  {
    slug: "zilian",
    title: "Zilian",
    description: "A restaurant website featuring its menu, current offers, reservations, takeaway, and catering.",
    technologies: ["Next.js", "Tailwind css", "TypeScript"],
    imageUrl: image25,
    liveUrl: "https://zilian.netlify.app/",
  },
  
];
