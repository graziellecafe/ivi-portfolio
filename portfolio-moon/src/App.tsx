import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { TopBar } from "./components/TopBar";
import { DesktopBackground } from "./components/DesktopBackground";
import { DesktopFolders } from "./components/DesktopFolders";
import { Dock } from "./components/Dock";
import { MacWindow } from "./components/MacWindow";
import type { SectionId } from "./types";

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const handleOpenSection = (section: SectionId, withSidebar = false) => {
    setActiveSection(section);
    setShowSidebar(withSidebar);
  };

  return (
    <main className="relative w-full h-[100dvh] overflow-hidden select-none">
      <DesktopBackground />
      <TopBar />

      {/* Pastas da área de trabalho: abrem direto SEM barra lateral */}
      <DesktopFolders
        activeSection={activeSection}
        onOpenSection={(section) => handleOpenSection(section, false)}
      />

      {/* Janela flutuante do macOS */}
      <AnimatePresence>
        {activeSection && (
          <MacWindow
            activeSection={activeSection}
            showSidebar={showSidebar}
            onSelectSection={(section) => setActiveSection(section)}
            onToggleSidebar={() => setShowSidebar((prev) => !prev)}
            onClose={() => setActiveSection(null)}
          />
        )}
      </AnimatePresence>

      {/* Dock inferior: Finder abre COM barra lateral */}
      <Dock activeSection={activeSection} onOpenSection={handleOpenSection} />
    </main>
  );
}

export default App;
