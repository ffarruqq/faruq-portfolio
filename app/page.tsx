import Navbar from '../components/navbar/Navbar';
import HeroStatement from '../components/HeroStatement';
import BlockCompositor from '../components/BlockCompositor/BlockCompositor';
import SelectedWorkSeparator from '@/components/SectionSeparators/SelectedWorkSeparator';
import MoreStuffSeparator from '@/components/SectionSeparators/MoreStuffSeparator';
import ProjectsGrid from '@/components/Projects/ProjectsGrid';
import ExplorationsSection from '@/components/ExplorationsSection';

export default function Page() {
  return (
    <>
      <Navbar />
      <BlockCompositor />
      <HeroStatement />
      <SelectedWorkSeparator />
      <ProjectsGrid />
      <MoreStuffSeparator />
      <ExplorationsSection />
    </>
  );
}