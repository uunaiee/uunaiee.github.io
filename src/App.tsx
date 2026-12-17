import { useCallback, useEffect, useState } from 'react';
import AboutPage from './pages/AboutPage';
import AnimationSoundPage from './pages/AnimationSoundPage';
import DesignHubPage from './pages/DesignHubPage';
import DorozomePage from './pages/DorozomePage';
import HomePage from './pages/HomePage';
import IndigoPersimmonPage from './pages/IndigoPersimmonPage';
import MiscWorkPage from './pages/MiscWorkPage';
import ModulesPage from './pages/ModulesPage';
import NacrePage from './pages/NacrePage';
import PrintmakingPage from './pages/PrintmakingPage';
import SpinningWeavingPage from './pages/SpinningWeavingPage';
import TextileHubPage from './pages/TextileHubPage';
import type { RouteId } from './types';

const ROUTE_SET = new Set<RouteId>([
  'home',
  'about',
  'textile',
  'indigo-persimmon',
  'spinning-weaving',
  'dorozome',
  'printmaking',
  'animation',
  'design',
  'modules',
  'misc',
  'nacre',
]);

function readRouteFromHash(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as RouteId;
  return ROUTE_SET.has(raw) ? raw : 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => readRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: RouteId) => {
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  switch (route) {
    case 'about':
      return <AboutPage onNavigate={navigate} />;
    case 'textile':
      return <TextileHubPage onNavigate={navigate} />;
    case 'indigo-persimmon':
      return <IndigoPersimmonPage onNavigate={navigate} />;
    case 'spinning-weaving':
      return <SpinningWeavingPage onNavigate={navigate} />;
    case 'dorozome':
      return <DorozomePage onNavigate={navigate} />;
    case 'printmaking':
      return <PrintmakingPage onNavigate={navigate} />;
    case 'animation':
      return <AnimationSoundPage onNavigate={navigate} />;
    case 'design':
      return <DesignHubPage onNavigate={navigate} />;
    case 'modules':
      return <ModulesPage onNavigate={navigate} />;
    case 'misc':
      return <MiscWorkPage onNavigate={navigate} />;
    case 'nacre':
      return <NacrePage onNavigate={navigate} />;
    case 'home':
    default:
      return <HomePage onNavigate={navigate} />;
  }
}
