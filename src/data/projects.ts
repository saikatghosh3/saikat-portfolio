
import { Project } from '../types';
// import image1 from '../assets/E-commerce.jpg';
import image2 from '../assets/Business.jpg';
// import image3 from '../assets/Landing page.jpg';
// import image4 from '../assets/Travel.jpg';
import image5 from '../assets/Healthcare.jpg.jpg';
import image6 from '../assets/MovieApp.jpg.jpg';
// import image8 from '../assets/Cartoon.jpeg';
import image9 from '../assets/Expense-tracker.png';
// import image11 from '../assets/newsPaper.jpg';
import image12 from '../assets/BusinessPortfolio.jpg';
import image13 from '../assets/ReactLandingPage.jpg';
import image14 from '../assets/DeshiMango.png'
import image16 from '../assets/mobile.png';
import ghorkothaImage from '../assets/projects/ghorkotha-honey.png';
import roshPolliImage from '../assets/projects/rosh-polli.jpg';
import abhraImage from '../assets/projects/abhra-perfume.png';
import threadCraftImage from '../assets/projects/threadcraft.webp';
import eliteStoreImage from '../assets/projects/elite-store.png';
import jatraImage from '../assets/projects/jatra-car.png';

export const projects: Project[] = [
  {
    slug: "ghorkotha",
    title: "GhorKotha — Ghee & Sundarbans Honey",
    description: "A Bengali storefront for locally sourced ghee and Sundarbans honey, with product discovery and nationwide cash-on-delivery ordering.",
    technologies: ["Next.js", "Tailwind CSS", "E-commerce"],
    imageUrl: ghorkothaImage,
    liveUrl: "https://khati-modhu-ghee.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/khati-modhu-ghee",
    featured: true
  },
  {
    slug: "rosh-polli",
    title: "Rosh Polli — Date Palm Harvest",
    description: "A seasonal commerce storefront for handcrafted date-palm jaggery, fresh sap, and traditional sweets.",
    technologies: ["Next.js", "Tailwind CSS", "E-commerce"],
    imageUrl: roshPolliImage,
    liveUrl: "https://rosh-polli.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/rosh-polli",
    featured: true
  },
  {
    slug: "abhra",
    title: "Abhra — Fragrance Store",
    description: "A premium fragrance storefront showcasing curated oud, floral, and unisex collections in a refined shopping experience.",
    technologies: ["Next.js", "Tailwind CSS", "E-commerce"],
    imageUrl: abhraImage,
    liveUrl: "https://perfume-black-beta.vercel.app/",
    featured: true
  },
  {
    slug: "threadcraft",
    title: "ThreadCraft — Apparel Store",
    description: "A fashion storefront for curated apparel with collection browsing, new arrivals, best sellers, and product pages built around clear imagery and pricing.",
    technologies: ["Next.js", "Tailwind CSS", "E-commerce"],
    imageUrl: threadCraftImage,
    liveUrl: "https://tshirt-website-h9tm.vercel.app/",
    featured: true
  },
  {
    slug: "elite-store",
    title: "Elite Store — E-commerce",
    description: "A Bengali online storefront with product search, category browsing, and an organized catalog of everyday essentials.",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB"],
    imageUrl: eliteStoreImage,
    liveUrl: "https://e-commerce-rosy-seven-24.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/e-commerce",
    featured: true
  },
  {
    slug: "jatra",
    title: "Jatra — Car Booking",
    description: "A Bengali car-rental experience for city, hourly, intercity, and airport rides, with vehicle selection and booking requests.",
    technologies: ["Next.js", "Tailwind CSS", "Booking"],
    imageUrl: jatraImage,
    liveUrl: "https://car-booking-puce.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/rent-car",
    featured: true
  },
  // {
  //   title: "E-Commerce Platform",
  //   description: "A full-featured e-commerce platform with cart functionality and payment integration",
  //   technologies: ["React", "TypeScript", "Tailwind CSS", "Redux"],
  //   imageUrl: image1, 
  //   liveUrl: "https://modernshop-e-commerce-website.vercel.app/",
  //   githubUrl: "https://github.com"
  // },
  {
    slug: "healthcare",
    title: "HealthCare",
    description: "A healthcare service site featuring medical services, doctors, health-check packages, and emergency-care information.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Redux"],
    imageUrl: image5, 
    liveUrl: "https://react-healthcare.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/react-healthcare",
    featured: true
  },
  {
    slug: "business-portfolio",
    title: "Business portfolio",
    description: "A business portfolio website with a modern design and smooth animations",
    technologies: ["React", "TypeScript", "Animations", "Tailwind CSS"],
    imageUrl: image2,
    liveUrl: "https://business-portfolio-website-responsive.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/business-portfolio-website",
  },
  {
    slug: "movie-app",
    title: "Movie app",
    description: "A movie discovery app for browsing popular titles by genre, language, and year.",
    technologies: ["React",  "Tailwind css", "TypeScript", "vite"],
    imageUrl: image6,
    liveUrl: "https://react-movie-app-seven-pi.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/react-movie-app",
  },
  // {
  //   title: "Landing Page Template",
  //   description: "A responsive landing page template with a clean design and reusable components",
  //   technologies: ["React", "Gsap", "Tailwind css", "TypeScript", "vite"],
  //   imageUrl: image3,
  //   liveUrl: "https://landing-page-design-eight-topaz.vercel.app/",
  //   githubUrl: "https://github.com"
  // },
  {
    slug: "desi-mango",
    title: "Desi Mango",
    description: "A responsive full-stack website with clean design and reusable components ",
    technologies: ["Next.js", "Tailwind css","MongoDb"],
    imageUrl: image14,
    liveUrl: "https://desi-mango.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/desi-mango",
    featured: true
  },
  // {
  //   title: "University website",
  //   description: "A responsive University website with a clean code and  design",
  //   technologies: ["Html", "Css", "JavaScript",],
  //   imageUrl: image7,
  //   liveUrl: "https://university-website-responsive.vercel.app/",
  //   githubUrl: "https://github.com"
  // },
  {
    slug: "mobile-gadget-store",
    title: "Mobile and Gadget E-commerce website",
    description: "A responsive E-commerce  fullstack website with a clean code and  design",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB"],
    imageUrl: image16,
    liveUrl: "https://mobile-and-gadget.vercel.app/",
    featured: true
  },
  {
    slug: "expense-tracker",
    title: "Expense-tracker",
    description: "A responsive Expense-tracker app ",
    technologies: ["React", "Tailwind css"],
    imageUrl: image9,
    liveUrl: "https://expense-tracker-git-main-saikat-ghoshs-projects.vercel.app/",
    githubUrl: "https://github.com/saikatghosh3/expense-tracker",
  },
  // {
  //   title: "Arcabit",
  //   description: "A responsive landing page website (Antivirus software) ",
  //   technologies: ["Html", "css", "JavaScript"],
  //   imageUrl: image10,
  //   liveUrl: "https://arcabait-webstie.vercel.app/",
  //   githubUrl: "https://github.com"
  // },
  // {
  //   title: "News app",
  //   description: "A full-stack news app for production use with authentication and authorization",
  //   technologies: ["PHP", "Laravel", "MySQL", "Bootstrap", "Tailwind CSS", "JavaScript"],
  //   imageUrl: image11,
  //   liveUrl: "https://trustnews.press/",
  //   githubUrl: "https://github.com"
  // },
  {
    slug: "personal-business-portfolio",
    title: "Personal Business portfolio ",
    description: "A personal business portfolio website with a modern design and smooth animations",
    technologies: ["Tailwind CSS", "JavaScript", "Html", "Css"],
    imageUrl: image12,
    liveUrl: "https://dtrixithubnew.netlify.app/",
  },
  {
    slug: "react-landing-page",
    title: "Simple React Landing Page",
    description: "A simple React landing page with responsive design and smooth scrolling",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    imageUrl: image13,
    liveUrl: "https://dtrixithubnew.netlify.app/",
    githubUrl: "https://github.com/saikatghosh3/react-landing-page",
  }
  // {
  //   title: "Travel and turism website", 
  //   description: "A travel and tourism website with a booking system and user authentication",
  //   technologies: ["React", "TypeScript", "Redux", "Styled Components", "Firebase"],
  //   imageUrl: image4,
  //   liveUrl: "https://destination-travel-theta.vercel.app/",
  //   githubUrl: "https://github.com"
  // }
  // {
  //   title: "Weather Dashboard",
  //   description: "Interactive weather dashboard with real-time updates and historical data visualization",
  //   technologies: ["React", "D3.js", "TypeScript", "API Integration"],
  //   imageUrl: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80",
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com"
  // },
  // {
  //   title: "Fitness Tracking App",
  //   description: "Mobile-first fitness tracking application with workout plans and progress visualization",
  //   technologies: ["React Native", "TypeScript", "Redux", "Chart.js"],
  //   imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80",
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com"
  // }
];