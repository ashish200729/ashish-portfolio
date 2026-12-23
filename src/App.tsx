import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import Link from './components/Link';
import RecordSection from './components/RecordSection';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import WorkSection from './components/WorkSection';
import { getProject } from './data/projects';
import { getResearchNote } from './data/research';
import { HOME_META, NOT_FOUND_META, PROJECTS_META, RESEARCH_META, projectMeta, researchMeta, type PageMeta } from './data/seo';
import { useVisitorCount } from './hooks/useVisitorCount';
import ProjectPage from './pages/ProjectPage';
import ProjectsPage from './pages/ProjectsPage';
import ResearchIndexPage from './pages/ResearchIndexPage';
import ResearchPage from './pages/ResearchPage';
import { matchRoute, usePathname, useRouteEffects } from './router';

function NotFound() {
  return (
    <div className="reading-column pt-10 sm:pt-12">
      <h1 className="text-lg font-medium tracking-[-0.02em]">Page not found</h1>
      <p className="mt-3 text-sm leading-[1.85] text-ink-2">That page doesn’t exist. Try the <Link to="/" className="text-link">home page</Link> or browse <Link to="/projects" className="text-link">all projects</Link>.</p>
    </div>
  );
}

function App() {
  const pathname = usePathname();
  const route = matchRoute(pathname);
  const visitors = useVisitorCount();
  const project = route.name === 'project' ? getProject(route.slug) : undefined;
  const research = route.name === 'research' ? getResearchNote(route.slug) : undefined;

  let meta: PageMeta = NOT_FOUND_META;
  if (route.name === 'home') meta = HOME_META;
  else if (route.name === 'projects') meta = PROJECTS_META;
  else if (route.name === 'research-index') meta = RESEARCH_META;
  else if (project) meta = projectMeta(project);
  else if (research) meta = researchMeta(research);
  useRouteEffects(pathname, meta, project, research);

  let page;
  if (route.name === 'home') {
    page = (
      <>
        <HeroSection />
        <WorkSection />
        <div className="reading-column">
          <RecordSection />
          <AboutSection />
          <ContactSection />
        </div>
      </>
    );
  } else if (route.name === 'projects') {
    page = <ProjectsPage />;
  } else if (route.name === 'research-index') {
    page = <ResearchIndexPage />;
  } else if (project) {
    page = <ProjectPage key={project.slug} project={project} />;
  } else if (research) {
    page = <ResearchPage key={research.slug} note={research} />;
  } else {
    page = <NotFound />;
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>{page}</main>
      <SiteFooter home={route.name === 'home'} visitors={visitors} />
    </>
  );
}

export default App;
