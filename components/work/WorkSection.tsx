import ProjectCard from "./ProjectCard";
import ModelPreview from "./ModelPreview";
import { portfolio } from "../../lib/portfolio";

export default function WorkSection() {
  return (
    <ul
      aria-label="Projects"
      className="grid w-full max-w-80 grid-cols-1 justify-between gap-x-8 gap-y-10 select-none
        sm:max-w-3xl sm:grid-cols-[repeat(2,minmax(0,20rem))]
        lg:max-w-6xl lg:grid-cols-[repeat(3,minmax(0,20rem))]"
    >
      {portfolio.map(({ slug, title, caption, model }) => (
        <ProjectCard key={slug} href={`/work/${slug}`} title={title} description={caption}>
          <ModelPreview model={model} />
        </ProjectCard>
      ))}
    </ul>
  );
}
