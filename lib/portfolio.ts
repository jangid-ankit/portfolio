// Only projects linked from the homepage belong in the public sitemap.
export const portfolio = [
  {
    slug: "engineering-a-safer-crash-guard",
    title: "Engineering a Safer Crash Guard",
    model: "cb350_guard",
    caption: "Inspired from a real-life incident",
    description: "How a real incident inspired Ankit Jangid to design a safer motorcycle crash guard for the CB350.",
  },
  {
    slug: "smart-planter-mechanics-and-fog-system",
    title: "Smart Planter - Mechanics",
    model: "mini_mechanics",
    caption: "Can create the imagined.",
    description: "Explore the mechanical design and fog system behind Ankit Jangid’s smart planter.",
  },
  {
    slug: "smart-planter-control-system",
    title: "Smart Planter - Control System",
    model: "mini_cs",
    caption: "Can automate anything.",
    description: "A look at the control system Ankit Jangid built to automate a smart planter.",
  },
  {
    slug: "raspberry-pi-4-enclosure",
    title: "Raspberry Pi Cooling Case",
    model: "pi",
    caption: "Precise engineering. 4000+ downloads on GrabCad",
    description: "Explore Ankit Jangid’s Raspberry Pi 4 cooling enclosure, a case design with over 4,000 downloads on GrabCAD.",
  },
] as const;
