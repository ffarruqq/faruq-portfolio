import HeroStatement from './HeroStatement';
import BlockCompositor from './BlockCompositor/BlockCompositor';
import SelectedWorkSeparator from '@/components/SectionSeparators/SelectedWorkSeparator';
import MoreStuffSeparator from '@/components/SectionSeparators/MoreStuffSeparator';
import ProjectsGrid from '@/components/Projects/ProjectsGrid';
import ExplorationsSection from '@/components/ExplorationsSection';
import ProjectsRouteScroller from '@/components/Projects/ProjectsRouteScroller';

export default function HomePageContent() {
  return (
    <>
      <ProjectsRouteScroller />
      <BlockCompositor />
      <HeroStatement />
      <SelectedWorkSeparator />
      <ProjectsGrid />
      <MoreStuffSeparator />
      <ExplorationsSection />
    </>
  );
}
