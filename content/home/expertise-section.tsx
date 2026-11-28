import { PiStackMinusFill, PiDevices } from "react-icons/pi";
import { RiChatVoiceAiFill } from "react-icons/ri";
import { siteNavigationMap } from "../site-navigation";
import {
  projects,
  workExperiences,
  research,
  achievements,
} from "@/.velite";

export const expertiseContent = {
  title: "What I work on",
  stats: [
    {
      label: `${projects.length}+ projects`,
      href: siteNavigationMap.PROJECTS.href,
    },
    {
      label: `${workExperiences.length} ${workExperiences.length === 1 ? "company" : "companies"}`,
      href: `${siteNavigationMap.ABOUT.href}#experience`,
    },
    {
      label: `${research.filter((r) => r.isPublished).length}+ papers`,
      href: siteNavigationMap.RESEARCH.href,
    },
    {
      label: `${achievements.length}+ awards`,
      href: siteNavigationMap.ACHIEVEMENTS.href,
    },
  ],
  expertise: [
    {
      title: "Full Stack Development",
      points: [
        "Architecting end-to-end SaaS products",
        "Building scalable web and mobile applications",
        "Designing reusable APIs and product integrations",
      ],
      icon: <PiDevices />,
    },
    {
      title: "Backend & System Architecture",
      points: [
        "Designing modular, maintainable backend systems",
        "Building scalable services and data architectures",
        "Engineering authentication, authorization, and infrastructure",
      ],
      icon: <PiStackMinusFill />,
    },
    {
      title: "AI & Machine Learning",
      points: [
        "Shipping production-grade AI/ML pipelines",
        "Integrating LLMs into real-world product workflows",
        "Building AI-powered features and applications",
      ],
      icon: <RiChatVoiceAiFill />,
    },
  ],
};
