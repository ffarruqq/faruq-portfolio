import ProjectCard from '@/components/Projects/ProjectCard';

// ─── Data ─────────────────────────────────────────────────────────────────────
// Replace placeholder values with real project data when ready.
 
const projects = [
  {
    id: 1,
    title: 'Redesigning Card Reconciliation for Nutrition International',
    linkText: 'READ CASE STUDY',
    linkHref: '/case-studies/nutrition-international',
    size: 'large'  as const,
  },
  {
    id: 2,
    title: 'Interface Design for a Mobile Dating Platform',
    linkText: 'READ CASE STUDY',
    linkHref: '/case-studies/racing-date',
    size: 'small' as const,
  },
  {
    id: 3,
    title: 'This is a project',
    linkText: 'READ CASE STUDY',
    linkHref: '#',
    size: 'small' as const,
  },
];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function ProjectsGrid() {
  const [largeProject, ...smallProjects] = projects;
 
  return (
    <section id="projects" className="w-full scroll-mt-[73px] pt-10 pb-25">
 
      {/*
        Outer wrapper — margin-based responsive horizontal spacing.
        120px margins on 1440px desktop → 1200px live content area.
        Shrinks proportionally at intermediate sizes before collapsing to mobile.
      */}
      <div className="w-full mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px]">
 
        {/*
          Bento grid
          ─────────────────────────────────────────────────────────
          Desktop (lg+):  CSS grid, fr-unit columns (3fr 2fr mirrors the 712:468
                          ratio). fr units scale with the wrapper at every desktop
                          size — no fixed-px breakage at intermediate widths.
          Mobile (< lg):  Collapses to flex-col, full-width single column.
        */}
        <div className="flex flex-col lg:grid lg:grid-cols-[3fr_2fr] gap-5">
 
          {/* Card 1 — Large, left column */}
          <ProjectCard {...largeProject} />
 
          {/* Right column — vertical stack of Cards 2 & 3, gap-5 (20px) between them */}
          <div className="flex flex-col gap-5">
            {smallProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
 
        </div>
      </div>
    </section>
  );
}
