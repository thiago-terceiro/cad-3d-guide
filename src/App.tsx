import { lazy, Suspense, useState } from "react";
import { BeginnerStartGuide } from "@/components/BeginnerStartGuide";
import { CurriculumStepper } from "@/components/CurriculumStepper";
import { HeroArchitectureMap } from "@/components/HeroArchitectureMap";
import { Navbar } from "@/components/Navbar";
import { SectionSkeleton } from "@/components/SectionSkeleton";
import { TechStackGuide } from "@/components/TechStackGuide";
import { I18nProvider, useTranslation } from "@/i18n/I18nContext";

// Three.js-heavy sections are code-split so the landing guide paints without waiting on WebGL code.
const CodeCadStudio = lazy(() =>
  import("@/components/CodeCadStudio").then((m) => ({ default: m.CodeCadStudio })),
);
const PhysicsFeaSandbox = lazy(() =>
  import("@/components/PhysicsFeaSandbox").then((m) => ({ default: m.PhysicsFeaSandbox })),
);
const SlicerAnalyzer = lazy(() =>
  import("@/components/SlicerAnalyzer").then((m) => ({ default: m.SlicerAnalyzer })),
);
const GeneralExamplesPage = lazy(() =>
  import("@/components/GeneralExamplesPage").then((m) => ({ default: m.GeneralExamplesPage })),
);

export type AppPage = "lab" | "examples";

function AppShell() {
  const { t } = useTranslation();
  const [activePage, setActivePage] = useState<AppPage>("lab");

  const handleNavigatePage = (page: AppPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen bg-[#090D16] text-[#F1F5F9]">
      <Navbar activePage={activePage} onNavigatePage={handleNavigatePage} />
      {activePage === "lab" ? (
        <main>
          <BeginnerStartGuide onOpenExamples={() => handleNavigatePage("examples")} />
          <HeroArchitectureMap />
          <Suspense fallback={<SectionSkeleton id="cad-studio" />}>
            <CodeCadStudio />
          </Suspense>
          <Suspense fallback={<SectionSkeleton id="physics-fea" />}>
            <PhysicsFeaSandbox />
          </Suspense>
          <Suspense fallback={<SectionSkeleton id="slicer" />}>
            <SlicerAnalyzer />
          </Suspense>
          <TechStackGuide />
          <CurriculumStepper />
        </main>
      ) : (
        <Suspense fallback={<SectionSkeleton id="examples" />}>
          <GeneralExamplesPage onBack={() => handleNavigatePage("lab")} />
        </Suspense>
      )}
      <footer className="border-t border-[#1F2937] bg-[#090D16] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 font-mono text-xs text-[#94A3B8] sm:px-6">
          <span>{t.footer.title}</span>
          <span>{t.footer.stack}</span>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}

export default App;
