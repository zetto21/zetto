import Image from "next/image";
import type { ProjectItem } from "@/data/profile";

export function ProjectsShowcase({ projects }: { projects: ProjectItem[] }) {
  return projects.map(p => (
    <article key={p.id} id={p.id} className="project-story">
      {p.logoUrl && <Image src={p.logoUrl} width={100} height={100} alt="" />}
      <h2>{p.title}</h2>
      <small>{[p.team,p.role,p.period].filter(Boolean).join(" · ")}</small>
      <p>{p.overview}</p>
      <div className="actions">
        {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer">공식 사이트 ↗</a>}
        {p.links.store && <a href={p.links.store} target="_blank" rel="noreferrer">앱 다운로드 ↗</a>}
      </div>
      <details>
        <summary>주요 기능과 사용 기술</summary>
        {p.features?.map(feature => <p key={feature}>{feature}</p>)}
        <strong>{p.stack.join(" · ")}</strong>
      </details>
    </article>
  ));
}
