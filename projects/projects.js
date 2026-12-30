// Every project on the site, in display order. The first three lead the homepage carousel.
// The homepage and projects/index.html both render from this list.
// image and link are optional and are relative to the site root.
const PROJECTS = [
    {
        title: "GardenerX: Autonomous Lawn Care",
        shortTitle: "GardenerX",
        tags: "Autonomous systems · Embedded",
        category: "Autonomous systems",
        kind: "Personal project",
        description: "An autonomous electric lawnmower prototype built to make routine lawn care more accessible. The project brings together a custom mobile platform, embedded control, GNSS waypoint navigation, and safety systems.",
        image: "images/gx-cover.png",
        alt: "GardenerX autonomous lawnmower prototype",
        link: "projects/auto-lawnmower/"
    },
    {
        title: "Fluid Model Simulations",
        shortTitle: "Fluid Model Simulations",
        tags: "Research · Machine learning",
        category: "Computational research",
        kind: "University of Memphis",
        description: "Research work involving machine-learning algorithms and simulation scripts for fluid models. I developed a reproducible workflow for background removal in LCC videos of blending flows.",
        image: "images/fluid-model-cover.jpg",
        alt: "Fluid model simulation research",
        link: "projects/CFD-intern/"
    },
    {
        title: "Smart Audio Player",
        shortTitle: "Smart Audio Player",
        tags: "Electronics · Personal build",
        category: "Electronics and embedded systems",
        kind: "Personal project",
        description: "A low-cost audio player built for my temple to replace a broken chanting player, with a strict $50 budget. The project focused on making a practical device from readily available components.",
        image: "images/smart-audio-cover.jpg",
        alt: "Custom-built smart audio player",
        link: "projects/smart-music-player/"
    },
    {
        title: "Humanoid Contact Sensing",
        shortTitle: "Humanoid Contact Sensing",
        tags: "Robotics · Research",
        category: "Robotics research",
        kind: "UAH Robotics Control Lab",
        description: "A data-collection circuit I am currently designing for a humanoid robot. It uses a Pi Zero and plunger-style limit sensors to detect contact between the harness and the ground during training."
    },
    {
        title: "Robotic Arm",
        shortTitle: "Robotic Arm",
        tags: "Electrical design · Team lead",
        category: "Robotics",
        kind: "UAH Space Hardware Club",
        description: "A robotic arm designed to perform various challenges. As Electrical Team Lead, I led the team creating its schematics and block diagram."
    }
];
