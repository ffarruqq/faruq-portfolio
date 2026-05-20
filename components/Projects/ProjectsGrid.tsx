import ProjectCard from '@/components/Projects/ProjectCard';
import { PROJECTS_SECTION_ID } from '@/components/Projects/projectsNavigation';

// ─── Data ─────────────────────────────────────────────────────────────────────
// Replace placeholder values with real project data when ready.
 
const projects = [
  {
    id: 1,
    title: 'Redesigning Card Reconciliation for Nutrition International',
    linkText: 'READ CASE STUDY',
    linkHref: '/case-studies/nutrition-international',
    size: 'large'  as const,
    imageSrc: '/images/Nutrition Intl Cover.png',   // ← put your image in /public/images/
    imageAlt: 'Image for a section of the card reconciliation application',
    visible: true,
  },
  {
    id: 2,
    title: 'Interface Design for a Mobile Dating Platform',
    linkText: 'READ CASE STUDY',
    linkHref: '/case-studies/racing-date',
    size: 'small' as const,
    imageSrc: '/images/Racing-Date Cover.png',   // ← put your image in /public/images/
    imageAlt: 'Image of a section from the racing date application',
    visible: true,
  },
  {
    id: 3,
    title: 'This is a project',
    linkText: 'READ CASE STUDY',
    linkHref: '#',
    size: 'small' as const,
    imageSrc: '/images/project-one.jpg',   // ← put your image in /public/images/
    imageAlt: 'Description of project',
    visible: false,
  },
];
 
// ─── Component ────────────────────────────────────────────────────────────────
 
export default function ProjectsGrid() {
  // Filter out hidden cards before splitting into layout slots
  const visibleProjects = projects.filter((p) => p.visible);
  const [largeProject, ...smallProjects] = visibleProjects;

 
  // Guard: don't render the section at all if there are no visible projects
  if (!largeProject) return null;
 
  return (
    <section id={PROJECTS_SECTION_ID} className="w-full py-16 scroll-mt-[73px]">
 
      {/*
        Outer wrapper — margin-based responsive horizontal spacing.
        120px margins on 1440px desktop → 1200px live content area.
        max-w-[1440px] caps the wrapper at the design reference width so the
        content stays at 1200px on screens wider than 1440px.
      */}
      <div className="w-full mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px]">
 
        {/*
          Bento grid
          ─────────────────────────────────────────────────────────
          Desktop (lg+):  CSS grid, 3fr 2fr columns (mirrors the 712:468 ratio).
                          items-start prevents the right column from stretching
                          to match the large card's height when only one small
                          card is visible.
          Mobile (< lg):  Collapses to flex-col, full-width single column.
        */}
        <div className="flex flex-col lg:grid lg:grid-cols-[3fr_2fr] lg:items-start gap-5">
 
          {/* Card 1 — Large, always in the left column */}
          <ProjectCard {...largeProject} />
 
          {/* Right column — only renders if there are visible small cards */}
          {smallProjects.length > 0 && (
            <div className="flex flex-col gap-5">
              {smallProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          )}
 
        </div>
      </div>
    </section>
  );
}
