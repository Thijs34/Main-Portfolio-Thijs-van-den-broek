import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { useLanguage, type Lang } from "./i18n/language";
import { metaFor } from "./lib/meta";
import { CaseStudy } from "./pages/CaseStudy";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Projects } from "./pages/Projects";
import ProveItPrivacy from "./pages/ProveItPrivacy";
import { findProject } from "./projects";

const Page = ({ path }: { path: string }) => {
  if (path === "/") return <Home />;
  if (path === "/projects") return <Projects />;
  const project = findProject(path.slice(1));
  return project ? <CaseStudy project={project} /> : <NotFound />;
};

const Layout = ({ path }: { path: string }) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const { title, description } = metaFor(path, lang);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [path, lang]);

  return (
    <>
      <Nav path={path} />
      <main id="main" tabIndex={-1}>
        <Page path={path} />
      </main>
      {path !== "/" && <Footer />}
    </>
  );
};

export const App = ({ path, lang }: { path: string; lang: Lang }) => {
  // Fallback for hosts that don't serve the static policy page at this address.
  if (path === "/prove-it-privacy") return <ProveItPrivacy />;
  return (
    <LanguageProvider initial={lang}>
      <Layout path={path} />
    </LanguageProvider>
  );
};
