import type { ImageMetadata } from "astro";
import cavitationCover from "../assets/fluid-model/high-shedding-frame-2930.jpg";
import gardenerxCover from "../assets/gx-cover.png";
import humanoidHarness from "../assets/humanoid-harness.jpg";
import inverseKinematics from "../assets/inverse-kinematics.png";
import roboticArm from "../assets/robotic-arm.jpg";
import satellitePcb from "../assets/satellite-payload/pcb.jpg";
import smartMusicPlayer from "../assets/smart-music-player.jpg";
import svdFigure from "../assets/svd-figure.jpg";

export interface Project {
  title: string;
  /** Shorter title, shown on the All projects page when there is no photo. */
  shortTitle: string;
  category: string;
  kind: string;
  description: string;
  /**
   * An imported image is optimized at build time. A string is a path under public/.
   * Without an image, the site shows the project name instead.
   */
  image?: ImageMetadata | string;
  alt?: string;
  /** "contain" shows the whole image on white, for charts. By default it is cropped to fill the frame. */
  imageFit?: "contain";
  /** Leave out until the project has its own page. */
  link?: string;
}

/** Every project on the site, most recent first by end date. The first one opens the home page carousel. */
export const projects: Project[] = [
  {
    title: "Compact Satellite Payload Flight Controller",
    shortTitle: "Satellite Flight Controller",
    category: "Avionics and PCB design",
    kind: "International CanSat",
    description:
      "A container payload that drops a small can payload, which stabilizes itself and collects measurements as it descends. The can payload is built around a dense 6-layer PCB.",
    image: satellitePcb,
    alt: "3D render of the can payload circuit board",
    link: "/projects/satellite-payload/",
  },
  {
    title: "Humanoid Contact Sensing",
    shortTitle: "Humanoid Contact Sensing",
    category: "Robotics and sensor circuits",
    kind: "UAH Robotics Control Lab",
    description:
      "A data-collection circuit I am currently designing for a humanoid robot. It uses a Pi Zero and plunger-style limit sensors to detect contact between the harness and the ground during training.",
    image: humanoidHarness,
    alt: "Humanoid training harness",
    link: "/projects/humanoid-training/",
  },
  {
    title: "Robotic Arm",
    shortTitle: "Robotic Arm",
    category: "Robotics and electrical design",
    kind: "UAH Space Hardware Club",
    description:
      "A robotic arm designed to perform various challenges. As Electrical Team Lead, I led the team creating its schematics and block diagram.",
    image: roboticArm,
    alt: "Robotic arm reaching for a panel of switches",
    link: "/projects/two-month-robotic-arm/",
  },
  {
    title: "SVD Image Compression",
    shortTitle: "SVD Image Compression",
    category: "Applied linear algebra",
    kind: "Personal project",
    description:
      "Compressing images with the singular value decomposition and checking the error against the Eckart-Young bound.",
    image: svdFigure,
    imageFit: "contain",
    alt: "Singular value spectrum, relative error versus rank, and an image compressed up to rank 100",
    link: "/projects/svd-image-compression/",
  },
  {
    title: "Inverse Kinematics Solver",
    shortTitle: "Inverse Kinematics Solver",
    category: "Robotics algorithms",
    kind: "Personal project",
    description:
      "Damped least-squares inverse kinematics solvers for different link configurations, in 2D and 3D.",
    image: inverseKinematics,
    imageFit: "contain",
    alt: "Plot of a two-link arm reaching its target after 289 steps with zero error",
    link: "/projects/inverse-kinematics-solver/",
  },
  {
    title: "GardenerX: Autonomous Lawn Care",
    shortTitle: "GardenerX",
    category: "Autonomous robotics",
    kind: "Personal project",
    description:
      "An autonomous electric lawnmower prototype built to make routine lawn care more accessible. The project brings together a custom mobile platform, embedded control, GNSS waypoint navigation, and safety systems.",
    image: gardenerxCover,
    alt: "GardenerX autonomous lawnmower prototype",
    link: "/projects/auto-lawnmower/",
  },
  {
    title: "Custom Image Removal Model for Cavitation Videos",
    shortTitle: "Cavitation Image Removal",
    category: "Machine learning and computer vision",
    kind: "University of Memphis",
    description:
      "Research work involving machine-learning algorithms and simulation scripts for fluid models. I developed a reproducible workflow for background removal in LCC videos of blending flows.",
    image: cavitationCover,
    alt: "Cavitation flow in a test video, before background removal",
    link: "/projects/fluid-model/",
  },
  {
    title: "Smart Audio Player",
    shortTitle: "Smart Audio Player",
    category: "Embedded electronics",
    kind: "Personal project",
    description:
      "A low-cost audio player built for my temple to replace a broken chanting player, with a strict $50 budget. The project focused on making a practical device from readily available components.",
    image: smartMusicPlayer,
    alt: "Circuit board layout for the smart audio player",
    link: "/projects/smart-music-player/",
  },
];
