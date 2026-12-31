/** The team, shown on the About page. Members without a photo get their initials. */
export type Member = {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio?: string;
  links?: { label: string; href: string }[];
};

export const team: Member[] = [
  {
    id: "armstrong-aboah",
    name: "Armstrong Aboah, PhD",
    role: "Founder & President",
    image: "/media/team/armstrong.webp",
    bio: "Transportation engineer. Eight years building computer-vision and machine-reasoning systems for mobility analytics and traffic management.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/armstrong-aboah-ph-d-5ab809142/" },
      { label: "Website", href: "https://aboaharmstrong.vercel.app/" },
    ],
  },
  {
    id: "andrews-danyo",
    name: "Andrews Danyo",
    role: "Co-Founder & CEO",
    image: "/media/team/andrews.webp",
    bio: "Civil engineer and data scientist (KNUST; University of Hull). Directs strategy, product roadmaps and the engineering team.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/andrews-danyo-55608775/" }],
  },
  {
    id: "kelvin-kwakye",
    name: "Kelvin Kwakye, PhD",
    role: "Chief Operating Officer",
    image: "/media/team/kelvin.webp",
    bio: "Industrial and systems engineer specializing in AI. Leads federally funded work on AI-driven safety training and driver behavior.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kelvin-kwasi-kwakye-ph-d-94a98216b/" },
      { label: "Website", href: "https://www.kelvinkwakye.com/" },
    ],
  },
  {
    id: "blessing-agyei-kyem",
    name: "Blessing Agyei Kyem",
    role: "Chief Technology Officer",
    image: "/media/team/blessing.webp",
    bio: "Leads the computer-vision and multimodal systems behind traffic monitoring and pavement assessment.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/blessing-agyei-kyem-b258121a8" },
      { label: "Website", href: "https://blessing-agyei-kyem.github.io/" },
    ],
  },
  {
    id: "joshua-asamoah",
    name: "Joshua Asamoah",
    role: "Chief Research Scientist",
    image: "/joshua.jpeg",
    bio: "Researches multi-camera tracking, spatio-temporal graph models and natural-language vehicle retrieval.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/joshua-kofi-asamoah-1ba4091a2/" }],
  },
  {
    id: "eugene-denteh",
    name: "Eugene Denteh",
    role: "Data Scientist",
    image: "/media/team/eugene.webp",
    bio: "Civil engineer (KNUST). Applies machine learning and computer vision to traffic video, travel behavior and the condition of pavements and structures.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/eugene-denteh-50aa0217a" },
      { label: "Website", href: "https://eugenedenteh.github.io/" },
    ],
  },
  {
    id: "christian-shardey",
    name: "Christian Shardey",
    role: "Chief Solutions Architect",
    bio: "Designs the architectures that connect our products to the systems agencies already run.",
  },
];
