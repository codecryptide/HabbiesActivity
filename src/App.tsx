import { useEffect, useState } from 'react';
import { HabbiesLandingPage } from './pages/HabbiesLandingPage';
import { HabbiesWebApp } from './pages/HabbiesWebApp';

type ViewMode = 'landing' | 'app';

function getViewFromHash(): ViewMode {
  return window.location.hash === '#app' ? 'app' : 'landing';
}

export function App() {
  const [view, setView] = useState<ViewMode>(getViewFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openWebApp = () => {
    window.location.hash = '#app';
    setView('app');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const backToLanding = () => {
    window.history.pushState(null, '', window.location.pathname);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (view === 'app') {
    return <HabbiesWebApp onBackToLanding={backToLanding} />;
  }

  return <HabbiesLandingPage onOpenWebApp={openWebApp} />;
}

export default App;
