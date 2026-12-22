import { ComponentPreview } from "./components/home/component-preview";
import { Faq } from "./components/home/faq";
import { Hero } from "./components/home/hero";
import { ScrollReveal } from "./components/home/scroll-reveal";
import { SiteFooter } from "./components/site-footer";
import { getDocsNavigation } from "./docs/_lib/navigation";

export default async function Home() {
  const groups = await getDocsNavigation();
  const components = groups.find((group) => group.title === "Components")?.links ?? [];

  return (
    <>
      <main className="flex-1">
        <Hero componentCount={components.length} />
        <ComponentPreview components={components} />
        <Faq />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
