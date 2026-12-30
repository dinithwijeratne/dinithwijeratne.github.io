import type { ImageMetadata } from "astro";
import gardenerxCover from "../assets/gx-cover.png";

export interface Project {
  title: string;
  category: string;
  kind: string;
  description: string;
  /** An imported image is optimized at build time. A string is a path under public/. */
  image: ImageMetadata | string;
  alt: string;
  link: string;
  /** Shorter wording for the selector card. */
  card: { title: string; tags: string };
}

export const projects: Project[] = [
  {
    title: "GardenerX: Autonomous Lawn Care",
    category: "Autonomous systems",
    kind: "Personal project",
    description:
      "An autonomous electric lawnmower prototype built to make routine lawn care more accessible. The project brings together a custom mobile platform, embedded control, GNSS waypoint navigation, and safety systems.",
    image: gardenerxCover,
    alt: "GardenerX autonomous lawnmower prototype",
    link: "/projects/auto-lawnmower/",
    card: { title: "GardenerX", tags: "Autonomous systems · Embedded" },
  },
  {
    title: "Fluid Model Simulations",
    category: "Computational research",
    kind: "University of Memphis",
    description:
      "Research work involving machine-learning algorithms and simulation scripts for fluid models. I developed a reproducible workflow for background removal in LCC videos of blending flows.",
    image: "/images/fluid-model-cover.jpg",
    alt: "Fluid model simulation research",
    link: "/projects/CFD-intern/",
    card: { title: "Fluid Model Simulations", tags: "Research · Machine learning" },
  },
  {
    title: "Smart Audio Player",
    category: "Electronics and embedded systems",
    kind: "Personal project",
    description:
      "A low-cost audio player built for my temple to replace a broken chanting player, with a strict $50 budget. The project focused on making a practical device from readily available components.",
    image: "/images/smart-audio-cover.jpg",
    alt: "Custom-built smart audio player",
    link: "/projects/smart-music-player/",
    card: { title: "Smart Audio Player", tags: "Electronics · Personal build" },
  },
];
