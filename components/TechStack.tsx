import styles from "./TechStack.module.css";

const stacks = {
  hardware: ["Embedded Systems", "PCB Design", "Sensors", "Microcontrollers", "Communication Protocols", "Digital Twins", "IoT Gateways", "Edge Computing"],
  ai: ["LLMs", "RAG", "Agentic Engineering", "Feature Engineering", "Time Series Analysis", "Predictive Maintenance"],
  software: ["Python", "TypeScript", "React", "Next.js", "Django", "FastAPI", "PostgreSQL", "REST APIs", "Docker", "Git", "Retool", "Azure"],
  engineering: ["CAD", "CFD", "FEA", "OpenFOAM", "SolidWorks", "Three.js", "Meta Quest", "Blender", "MATLAB", "Simulink", "Control Systems"],
  applications: ["Web", "Mobile", "3D Visualization", "XR", "Digital Twins", "Device Control", "Real-time Data"],
};

const flow = [
  {
    title: "Hardware / IoT",
    subtitle: "Sense the real world",
    items: stacks.hardware,
    output: "Data",
  },
  {
    title: "AI / Data",
    subtitle: "Turn data into intelligence",
    items: stacks.ai,
    output: "Intelligence",
  },
  {
    title: "Software",
    subtitle: "Build the system",
    items: stacks.software,
    output: "Experience",
  },
  {
    title: "Applications",
    subtitle: "Deliver useful experiences",
    items: stacks.applications,
  },
];

function StackCard({
  title,
  subtitle,
  items,
  output,
}: {
  title: string;
  subtitle: string;
  items: string[];
  output?: string;
}) {
  return (
    <section className={styles.card}>
      <header>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </header>
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {output && (
        <p className={styles.output}>
          {output}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 9h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </p>
      )}
    </section>
  );
}

export default function TechStack() {
  return (
    <section className={styles.section} aria-label="Tech stack">
      <h2 className="sr-only">Tech stack</h2>
      <StackCard
        title="3D / Engineering"
        subtitle="Design · simulate · validate"
        items={stacks.engineering}
      />
      <div className={styles.flow}>
        {flow.map((stage) => (
          <StackCard key={stage.title} {...stage} />
        ))}
      </div>
    </section>
  );
}
