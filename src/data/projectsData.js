import vibetbioLanding from "../assets/vibetbio landing page screenshot.png";
import vibetbio2 from "../assets/vibetbio2.png";
import vibetbio3 from "../assets/vibetbio3.png";
import vibetbio4 from "../assets/vibetbio4.png";
import animpros1 from "../assets/animpros.png";
import animpros2 from "../assets/animpros second asset.png";
import pricetagImg from "../assets/pricetag.png";
import pricetagFindStore from "../assets/pricetagfind store asset.png";
import pricetagFindProducts from "../assets/pricetagfindproducts asset.png";
import firstElectric1 from "../assets/firstelectric screen1.png";
import firstElectric2 from "../assets/firstelectric screen 2.png";
import seabedHome from "../assets/seabed app preview home.png";
import seabedOne from "../assets/Seabed app preview one.png";
import ApwenFarm from "../assets/apwenfarm.png";
import Bansoga from "../assets/Home.png";
import OnePlug from "../assets/oneplugTemplate.png";
import Vbot from "../assets/Vbot.png";
import npjBaner from "../assets/npj-banner2.png";
import me2 from "../assets/me2.png";
import gaze from "../assets/gaze.png";

export const projectsData = [
  {
    id: 9,
    slug: "vibetbio",
    title: "Vibet Bio",
    badge: "New · $5K SEDC Grant",
    category: "Healthcare Management OS / Healthtech",
    type: ["ui", "web"],
    year: "2022 – Present",
    image: vibetbioLanding,
    bgColor: "#14264a",
    client: "Vibet Bio (SEDC $5,000 Grant Winner)",
    role: "UI/UX Designer · Logo Designer · Frontend Developer",
    description: "A role-based healthcare management OS digitizing Nigerian clinical workflows—with dedicated dashboards for every medical role and a companion Patient web app.",
    challenge: "Manual, paper-heavy healthcare operations across Nigerian clinics caused slow patient intake, fragmented records, and unclear handoffs between departments. Digitizing this required strictly separating responsibilities across clinical staff without breaking real-time coordination or leaving patients out of the loop.",
    solution: "Designed the brand identity, logo, and end-to-end UI/UX in Figma and built the frontend in React and Vanilla CSS. Vibet Bio gives Nurses, Doctors, MROs, HCS staff, Imaging Officers, Lab Testers, and Admins purpose-built dashboards running on one live patient record—paired with a separate Patient web app for continuous care. The startup won a $5,000 grant from SEDC.",
    tech: ["React", "Figma", "Vanilla CSS", "Vite"],
    liveUrl: "https://vibetbio.com",
    gallery: [vibetbioLanding, vibetbio2, vibetbio3, vibetbio4],
  },
  {
    id: 1,
    slug: "seabed",
    title: "Seabed App",
    category: "Fintech & Cooperative Finance",
    type: "ui",
    year: "2024",
    image: seabedHome,
    bgColor: "#0c1e30",
    client: "Seabed Cooperative",
    role: "UI/UX Designer & Product Developer",
    description: "Seabed is a digital cooperative and financial platform designed to make cooperative financial activities easier, more accessible, and more convenient through a modern digital experience.",
    challenge: "Traditional cooperative financial services are often cluttered, confusing, and complex. The challenge was reducing this complexity into an accessible, intuitive mobile and web platform that establishes deep user trust.",
    solution: "Designed a clean, modern UI system with simplified navigation, transparent financial data visualizers, accessible daily savings modules, and a modern aesthetic that moves away from legacy banking visuals.",
    tech: ["UI/UX Design", "Figma", "Fintech Architecture", "React Mobile", "Design Systems"],
    liveUrl: "#",
    gallery: [seabedHome, seabedOne],
  },
  {
    id: 2,
    slug: "first-electric",
    title: "First Electric",
    category: "Renewable Energy / Corporate Website",
    type: "web",
    year: "2026",
    image: firstElectric1,
    bgColor: "#182a24",
    client: "First Electric",
    role: "UI/UX Design · Frontend Development · Responsive Web Design · Product Engineering",
    description: "A modern digital experience for a renewable-energy company powering homes, businesses, and communities with clean energy.",
    challenge: "Creating a digital presence for a renewable energy company whose services are technically complex requires balancing detailed information with clear, trustworthy messaging. The challenge was structuring First Electric's offerings—including solar installation, battery storage, inverter systems, and rural electrification—into an intuitive user journey that guides visitors seamlessly from discovery to action across all devices.",
    solution: "First Electric transforms clean energy solutions into a modern, accessible web application. The platform categorizes complex services into clear visual modules, communicates a transparent step-by-step customer onboarding process (Assessment → Design → Installation → Clean Power), and highlights community impact initiatives. Built with responsive React engineering, the site establishes credibility and drives engagement.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
    liveUrl: "#",
    gallery: [firstElectric1, firstElectric2],
  },
  {
    id: 3,
    slug: "bansonga",
    title: "Bansonga",
    category: "Gaming Platform / Marketplace",
    type: "ui",
    year: "2024",
    image: Bansoga,
    bgColor: "#141c24",
    client: "Bansonga",
    role: "Product Design · UI/UX · Frontend Development · Product Engineering",
    description: "A gaming marketplace and competitive tournament platform built for players to trade gaming accounts and compete across popular titles.",
    challenge: "Gaming communities frequently experience fragmented activity, with account trading and tournament discovery split across unmoderated social channels. Players seeking to buy or sell accounts face friction evaluating listing details and discovering trustworthy opportunities. The core product challenge required engineering a unified, gaming-native interface that structures marketplace listings and tournament workflows across multiple titles—including Call of Duty, Free Fire, and PUBG—without locking the identity to a single game.",
    solution: "Bansonga unites gaming commerce and competitive tournaments into a single cohesive ecosystem. The Gaming Marketplace enables players to browse, evaluate, and list accounts with structured data across Call of Duty, Free Fire, PUBG, and other titles. Simultaneously, the Tournament Hub allows competitive players to discover events, review prize structures, and join competitions seamlessly. By bridging trading and tournaments into one responsive platform, Bansonga streamlines the user journey for modern gamers.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "REST APIs", "Node.js", "Vite"],
    liveUrl: "https://bansonga.com/",
    gallery: [Bansoga],
  },
  {
    id: 4,
    slug: "pricetag",
    title: "Pricetag",
    category: "E-Commerce / Marketplace",
    type: "ui",
    year: "2026",
    image: pricetagImg,
    bgColor: "#063023",
    client: "Pricetag",
    role: "Product Design · UI/UX · Frontend Development · E-Commerce Engineering",
    description: "A modern B2B and B2C marketplace connecting Nigerian buyers and sellers through a unified digital commerce experience.",
    challenge: "Creating a two-sided marketplace that seamlessly accommodates both individual consumers (B2C) and commercial businesses (B2B) presents significant UX complexity. The challenge required balancing straightforward product discovery for buyers with powerful inventory, promotion, analytics, and verification tools for sellers without cluttering the interface.",
    solution: "Pricetag combines marketplace discovery, seller management, payments, AI-assisted product promotion, and merchant analytics into one unified ecosystem. Built with responsive React architecture and integrated checkout workflows, the platform streamlines how Nigerian merchants list, promote, and grow their businesses while providing buyers with a fast, trustworthy shopping experience.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "REST APIs", "Node.js", "Vite"],
    liveUrl: "#",
    gallery: [pricetagImg, pricetagFindStore, pricetagFindProducts],
  },
  {
    id: 5,
    slug: "agricverse",
    title: "Agricverse",
    category: "Agricultural Management Platform / Agritech",
    type: "web",
    year: "2024",
    image: ApwenFarm,
    bgColor: "#1e332c",
    client: "Agricverse Platform",
    role: "Fullstack Developer & UI/UX Designer",
    description: "A fullstack agricultural operations management portal monitoring crop yields, soil telemetry, inventory, and automated irrigation schedules.",
    challenge: "Aggregating real-time IoT sensor telemetry from remote agricultural plots and visualizing complex yield analytics for farm managers.",
    solution: "Architected a responsive dashboard powered by Node.js, MongoDB, Chart.js, and WebSockets for real-time sensor updates and automated reporting.",
    tech: ["React", "Node.js", "MongoDB", "Chart.js", "WebSockets"],
    liveUrl: "#",
    gallery: [ApwenFarm],
  },
  {
    id: 6,
    slug: "one-plug",
    title: "One Plug",
    category: "E-Commerce Template",
    type: "web",
    year: "2023",
    image: OnePlug,
    bgColor: "#2a2636",
    client: "OnePlug Digital Store",
    role: "Frontend Engineer",
    description: "A high-converting e-commerce storefront template optimized for digital products, hardware accessories, and instant checkout flows.",
    challenge: "Optimizing page load speed, checkout conversion friction, and product filtering performance across mobile and desktop devices.",
    solution: "Developed with Vite, React, and TailwindCSS with built-in Stripe payment integration and micro-interactions for instant cart feedback.",
    tech: ["React", "TailwindCSS", "Stripe API", "Vite", "Zustand"],
    liveUrl: "https://oneplug.shop",
    gallery: [OnePlug],
  },
  {
    id: 7,
    slug: "vbot",
    title: "Vbot",
    category: "Forex Trading Bot",
    type: "web",
    year: "2023",
    image: Vbot,
    bgColor: "#192233",
    client: "Vbot Trading Tech",
    role: "Fullstack Engineer",
    description: "An automated algorithmic trading platform providing live forex signal indicators, backtesting tools, and automated order execution.",
    challenge: "Processing sub-second market data streams and executing trades with zero latency UI updates during high volatility market conditions.",
    solution: "Engineered a Python algorithmic core integrated with a high-speed React dashboard using WebSockets and TradingView charts.",
    tech: ["Python", "React", "WebSockets", "TradingView API", "FastAPI"],
    liveUrl: "https://vbot.io",
    gallery: [Vbot],
  },
  {
    id: 8,
    slug: "animpros",

    title: "Animpros",
    category: "Animal Care Platform / Business Network",
    type: "web",
    year: "2026",
    image: animpros1,
    bgColor: "rgb(201, 251, 0)",
    client: "Animpros",
    role: "UI/UX Design · Frontend Development · Responsive Web Design · Product Engineering",
    description: "Trusted connections for animal care—connecting professionals, businesses, and institutes with people seeking reliable care.",
    challenge: "Finding reliable, vetted animal care professionals and specialized agencies available 24/7 often involves fragmented channels. Animpros needed a centralized platform that bridges pet owners and institutes with verified experts while empowering care businesses to showcase their skills and reach a broader audience.",
    solution: "Animpros establishes a modern digital ecosystem that simplifies discovery, connection, and growth. The platform enables 24/7 access to trusted experts, provides professionals with tools to expand their market reach, and enforces quality assurance with vetted profiles to deliver high-quality care for precious animals.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Vite"],
    liveUrl: "https://www.animpros.com/",
    gallery: [animpros1, animpros2],
  },
];

/**
 * Returns true if a project matches the selected portfolio filter tab.
 * Supports single-string `type` or multi-category array `type`.
 */
export function matchesProjectFilter(project, filter) {
  if (filter === "all") return true;
  if (Array.isArray(project.type)) {
    return project.type.includes(filter);
  }
  return project.type === filter;
}
