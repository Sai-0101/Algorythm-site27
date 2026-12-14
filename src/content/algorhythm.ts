// Content extracted from https://www.algorhythmvit.com/ (Tech Fest 2026).
// Every string below is taken from the reference site. Nothing is invented.

export const FESTIVAL = {
  name: "ALGORHYTHM",
  edition: "Tech Fest 2026",
  organisation: "Vidyalankar Institute of Technology",
  city: "Mumbai",
  // The official site counted down to 28 January 2026, 09:00.
  dateLabel: "28 January 2026",
  dateISO: "2026-01-28",
  startTime: "09:00",
  timeZone: "IST",
  tagline: "The ultimate convergence of technology and creativity.",
  metaDescription:
    "The ultimate convergence of technology and creativity. Choose your allegiance and prove your skills in the annual College Tech Fest.",
  social: {
    instagram:
      "https://www.instagram.com/technical_council.vit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    instagramHandle: "@technical_council.vit",
  },
} as const

export const ABOUT_PARAGRAPHS: { text: string; highlight?: string }[] = [
  {
    highlight: "ALGORHYTHM",
    text: "ALGORHYTHM - Vidyalankar Institute of Technology's flagship technical extravaganza. Where innovation meets competition, and the future of technology is shaped by brilliant minds.",
  },
  {
    text: "More than just a fest, ALGORHYTHM is a battleground of intellect featuring cutting-edge competitions in AI/ML, blockchain, robotics, web development, and cybersecurity. Join thousands of technocrats, industry experts, and visionaries in this epic saga of technological supremacy.",
  },
  {
    text: "Choose your faction, prove your mettle through hackathons, technical showcases, and innovation challenges. Whether you align with the Alliance of collaborative innovation or embrace the Empire's pursuit of technological dominance - your legend begins at VIT's most prestigious tech festival.",
  },
]

export type FactionId = "rebel" | "empire" | "neutral"

export interface FestivalEvent {
  id: string
  title: string
  // Two sizes of the same poster: 640x800 for the card and 320x400 for a phone.
  image: string
  imageSmall: string
  imageAlt: string
  description: string
  price: string
  faction: FactionId
  registrationUrl: string
}

export const FACTION_META: Record<
  FactionId,
  { name: string; motto: string; accent: string; badge: string; dot: string }
> = {
  rebel: {
    name: "The Alliance",
    motto: "Guardians of peace",
    accent: "text-[#9bb7c9]",
    badge: "border-[#9bb7c9]/30 text-[#9bb7c9]",
    dot: "bg-[#9bb7c9]",
  },
  empire: {
    name: "The Empire",
    motto: "Power unlimited",
    accent: "text-[#c9737f]",
    badge: "border-[#c9737f]/30 text-[#c9737f]",
    dot: "bg-[#c9737f]",
  },
  neutral: {
    name: "Neutral",
    motto: "Unaffiliated contenders",
    accent: "text-[#b8ad98]",
    badge: "border-[#b8ad98]/30 text-[#b8ad98]",
    dot: "bg-[#b8ad98]",
  },
}

export const EVENTS: FestivalEvent[] = [
  {
    id: "1",
    title: "Aqua Surge",
    image: "/posters/aqua.webp",
    imageSmall: "/posters/aqua-320.webp",
    imageAlt: "Aqua Surge poster, a water robotics competition at ALGORHYTHM 2026",
    description:
      "Aqua Surge is a water robotics competition that challenges teams to operate a boat-based robot.",
    price: "₹200",
    faction: "rebel",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdDFDvF5CTE2-s1uRqdpeJ84kVBNW0BZGjW4y4tlc7QjDFkJQ/viewform",
  },
  {
    id: "2",
    title: "Codeathon",
    image: "/posters/codeathon.webp",
    imageSmall: "/posters/codeathon-320.webp",
    imageAlt: "Codeathon poster, a coding competition at ALGORHYTHM 2026",
    description:
      "Experience the power of the dark side of programming. Learn advanced algorithms and data structures.",
    price: "₹400",
    faction: "empire",
    registrationUrl: "https://tinyurl.com/5bhsh5n3",
  },
  {
    id: "3",
    title: "Drone Dynamics",
    image: "/posters/drone.webp",
    imageSmall: "/posters/drone-320.webp",
    imageAlt: "Drone Dynamics poster, a racing drone competition at ALGORHYTHM 2026",
    description:
      "Design and build a high-speed, stable racing drone optimized for agility and control.",
    price: "₹350",
    faction: "neutral",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfW9LM5B_FDDSQHUtejVhDSsPFy_jqJj2a5yRUD93TPANEeGg/viewform",
  },
  {
    id: "4",
    title: "Robo Kick",
    image: "/posters/kick.webp",
    imageSmall: "/posters/kick-320.webp",
    imageAlt: "Robo Kick poster, a robot football competition at ALGORHYTHM 2026",
    description:
      "To design, build, and program autonomous or remotely controlled robots capable of navigating a soccer field, demonstrating technical skills in robotics, teamwork, and strategic thinking to compete in a thrilling, goal-oriented game of soccer. The event aims to foster innovation, creativity, and problem-solving abilities while promoting interest in robotics and engineering among participants.",
    price: "₹350",
    faction: "neutral",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfGWYSlmgLzkZfWnqjWVP_gUGGDOv2FJxTuSYEIbC6AuU6sIQ/viewform",
  },
  {
    id: "5",
    title: "Maze Maverick",
    image: "/posters/maze.webp",
    imageSmall: "/posters/maze-320.webp",
    imageAlt: "Maze Maverick poster, an autonomous maze robot competition at ALGORHYTHM 2026",
    description:
      "In this competition the participant, or team of participants, must design and build an autonomous robotic “mouse” capable of traversing a maze of standard dimensions from a specified corner to the other corner in the shortest time possible.",
    price: "₹200",
    faction: "empire",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSelyhoyvkUrtq9cUsMf7NnjcYeBi0FWM9IR8k6ZmKAhhHufdg/viewform",
  },
  {
    id: "6",
    title: "Mech Velocity",
    image: "/posters/mech.webp",
    imageSmall: "/posters/mech-320.webp",
    imageAlt: "Mech Velocity poster, a robot course competition at ALGORHYTHM 2026",
    description:
      "The objectives are to build a fast, reliable, and agile robot capable of navigating a challenging course autonomously or remotely. Key goals include optimizing navigation, ensuring durability, and incorporating innovative sensors and technologies for real-time decision-making. Teams should also focus on efficiency, adaptability to changing conditions, and adherence to safety and competition rules. Additionally, creative design and strong teamwork are essential for achieving a competitive edge.",
    price: "₹350",
    faction: "neutral",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc8sK6LVkoxdrWcGbHJfVHIsETRaLTrnh3M6Sv-EI6w-DhWWQ/viewform",
  },
  {
    id: "7",
    title: "Path Blitz",
    image: "/posters/path.webp",
    imageSmall: "/posters/path-320.webp",
    imageAlt: "Path Blitz poster, a line follower robot competition at ALGORHYTHM 2026",
    description:
      "The objective of PATH BLITZ is to design and build a fast, precise, and reliable autonomous line follower robot capable of accurately detecting and following a predefined line path on the arena. Teams are expected to optimize sensor calibration, control algorithms, and mechanical stability to complete the track in the least possible time without human intervention. Emphasis is placed on accuracy, consistency, smooth motion, and adherence to all safety and competition rules. Innovation in sensing and control strategies is encouraged to gain a competitive edge.",
    price: "₹200",
    faction: "neutral",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdGJD76KQlH-oWZ8BejqlyxizioJ7ZZwOfRvKP5zYnoCotWXg/viewform",
  },
  {
    id: "8",
    title: "Steel Striker",
    image: "/posters/steel.webp",
    imageSmall: "/posters/steel-320.webp",
    imageAlt: "Steel Striker poster, a robot battle competition at ALGORHYTHM 2026",
    description:
      "To design and construct autonomous or remotely controlled robots that can compete in a head-to-head battle to push their opponent out of a designated arena (the “dohyo”). The event aims to encourage creativity, engineering skills, and strategic problem-solving while fostering a spirit of innovation, teamwork, and sportsmanship in robotics enthusiasts.",
    price: "₹300",
    faction: "neutral",
    registrationUrl:
      "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdT4zLpvt9PaR6s3JftPrMNM4oaVm4dthVR6gVMgyF7Yaz1Mw/viewform",
  },
]

export interface CommitteeContact {
  name: string
  role: string
  email: string
  phone: string
}

// Only the three contacts published on /contact. The public /team page lists
// placeholder character names, so no other names are reproduced here.
export const COMMITTEE: CommitteeContact[] = [
  {
    name: "Durgesh Dere",
    role: "Secretary",
    email: "durgesh.dere@vit.edu.in",
    phone: "+91 82685 15454",
  },
  {
    name: "Rahul Ambhore",
    role: "Jt Secretary",
    email: "rahul.ambhore@vit.edu.in",
    phone: "+91 93567 52336",
  },
  {
    name: "Siddhesh Rajguru",
    role: "Jt Secretary",
    email: "siddhesh.rajguru@vit.edu.in",
    phone: "+91 93248 73439",
  },
]

// Three sizes per photo: 400 and 800 for the grid, 1600 for the full view.
export const GALLERY: { src: string; srcSmall: string; srcLarge: string; alt: string }[] =
  Array.from({ length: 20 }, (_, i) => ({
    src: `/gallery/g${i + 1}-800.webp`,
    srcSmall: `/gallery/g${i + 1}-400.webp`,
    srcLarge: `/gallery/g${i + 1}-1600.webp`,
    alt: `ALGORHYTHM festival photo ${i + 1}`,
  }))

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "What is Algorhythm?",
    answer:
      "Algorhythm is the annual technical festival of Vidyalankar Institute of Technology, Mumbai. It runs competitions in AI/ML, blockchain, robotics, web development and cybersecurity.",
  },
  {
    question: "When does Algorhythm 2026 take place?",
    answer:
      "It starts on 28 January 2026 at 09:00 IST.",
  },
  {
    question: "Where is the festival held?",
    answer:
      "At Vidyalankar Institute of Technology, Mumbai. No street address is listed.",
  },
  {
    question: "Which events can I take part in?",
    answer:
      "There are eight events: Aqua Surge, Codeathon, Drone Dynamics, Robo Kick, Maze Maverick, Mech Velocity, Path Blitz and Steel Striker.",
  },
  {
    question: "How do I register?",
    answer:
      "Each event card has a Register button that opens that event's registration form. Most forms are Google Forms, and Codeathon uses a short link.",
  },
  {
    question: "What does it cost to enter?",
    answer:
      "Event entry fees range from ₹200 to ₹400. The exact fee is shown on each event card: ₹200 for Aqua Surge, Maze Maverick and Path Blitz, ₹300 for Steel Striker, ₹350 for Drone Dynamics, Robo Kick and Mech Velocity, and ₹400 for Codeathon.",
  },
  {
    question: "Who do I contact for help?",
    answer:
      "Contact the Technical Council office bearers listed in the committee section. Durgesh Dere is the Secretary, and Rahul Ambhore and Siddhesh Rajguru are Joint Secretaries.",
  },
]

export interface NavItem {
  id: string
  label: string
  index: string
}

// The footer uses longer anchor text than the top bar, so a search engine can
// read what each section holds from the link alone.
export const FOOTER_LINKS: NavItem[] = [
  { id: "about", label: "About ALGORHYTHM 2026", index: "01" },
  { id: "events", label: "Events and entry fees", index: "02" },
  { id: "factions", label: "Alliance and Empire factions", index: "03" },
  { id: "schedule", label: "Date, time and venue", index: "04" },
  { id: "gallery", label: "Festival photos", index: "05" },
  { id: "committee", label: "Technical Council contacts", index: "06" },
  { id: "faq", label: "Festival FAQ", index: "07" },
  { id: "contact", label: "Contact and registration", index: "08" },
]

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "events", label: "Events", index: "02" },
  { id: "factions", label: "Factions", index: "03" },
  { id: "schedule", label: "Schedule", index: "04" },
  { id: "gallery", label: "Gallery", index: "05" },
  { id: "committee", label: "Committee", index: "06" },
  { id: "faq", label: "FAQ", index: "07" },
  { id: "contact", label: "Contact", index: "08" },
]
