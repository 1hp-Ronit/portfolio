import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Recognition } from './components/Recognition';
import { Stack } from './components/Stack';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ProjectSheet } from './components/ProjectSheet';
import { MediaViewer, MediaState } from './components/MediaViewer';
import { ProjectItem } from './data/portfolioData';

export const App: React.FC = () => {
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [media, setMedia] = useState<MediaState>({ kind: 'none' });

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <a href="#work" className="skip-link">
        Skip to work
      </a>

      <Header />

      <main>
        <Hero />
        <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-24">
          <Work onOpenProject={setProject} />
          <Recognition onOpenMedia={setMedia} />
          <Stack />
          <About onOpenImage={setMedia} />
        </div>
      </main>

      <Contact />

      {project && (
        <ProjectSheet project={project} onClose={() => setProject(null)} onOpenMedia={setMedia} />
      )}

      <MediaViewer media={media} onClose={() => setMedia({ kind: 'none' })} />
    </div>
  );
};

export default App;
