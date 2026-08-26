import {
  Binary,
  Bot,
  BriefcaseBusiness,
  Cpu,
  Factory,
  MapPinned,
  Microchip,
  RadioTower,
  type LucideIcon,
} from "lucide-react";

export type Activity = {
  title: string;
  description: string;
  label: string;
  icon: LucideIcon;
  tone: "mint" | "blue" | "amber";
};

export const activities: Activity[] = [
  {
    title: "Robotics Project",
    description:
      "A weekly space to prototype, solder, debug and turn classroom theory into working hardware.",
    label: "Build together",
    icon: Bot,
    tone: "mint",
  },
  {
    title: "Industry Talks",
    description:
      "Meet engineers, founders and researchers working at the edge of electronics and computing.",
    label: "Connect with industry",
    icon: BriefcaseBusiness,
    tone: "blue",
  },
  {
    title: "Site Visits",
    description:
      "Step inside engineering and technology workplaces around Ireland and see how teams operate.",
    label: "See engineering in action",
    icon: MapPinned,
    tone: "amber",
  },
];

export const knowledgeTopics = [
  {
    title: "Components",
    description: "Resistors, sensors, motors, drivers and the parts that make a circuit useful.",
    icon: Microchip,
    keywords: ["resistor", "sensor", "motor", "driver", "component"],
  },
  {
    title: "Equipment",
    description: "Use oscilloscopes, power supplies, soldering tools and lab equipment safely.",
    icon: RadioTower,
    keywords: ["oscilloscope", "soldering", "lab", "equipment", "power supply"],
  },
  {
    title: "Programming",
    description: "Move from your first microcontroller sketch to reliable embedded software.",
    icon: Binary,
    keywords: ["arduino", "code", "embedded", "programming", "microcontroller"],
  },
  {
    title: "Engineering concepts",
    description: "Understand signals, control, power and the ideas behind a successful build.",
    icon: Cpu,
    keywords: ["signal", "control", "power", "engineering", "concept"],
  },
  {
    title: "Making & manufacturing",
    description: "Design, fabricate and assemble parts using practical workshop processes.",
    icon: Factory,
    keywords: ["pcb", "3d print", "manufacturing", "fabrication", "making"],
  },
];

export const archiveItems = [
  {
    context: "Workshop · 2026",
    title: "MakerLabs",
    description: "A guided starting point for hobby electronics, tools and hands-on making.",
    href: "https://ucdelecsoc.github.io/MakerLabs26/",
    tag: "MakerLabs learning track",
  },
  {
    context: "Project resources",
    title: "Micromouse",
    description: "Workshop notes and build resources for autonomous maze-solving robots.",
    href: "https://hackclub.ucdelecsoc.com/micromouse.html",
    tag: "Micromouse build hub",
  },
  {
    context: "Society history",
    title: "ElecSoc history",
    description: "Preserving the events, teams and projects built by each committee.",
    href: "/archive",
    tag: "Archive since 1990",
  },
];
