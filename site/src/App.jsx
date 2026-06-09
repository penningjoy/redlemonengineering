import { useEffect, useState } from 'react';
import WebMasteryArticle from './articles/web-mastery';
import LamportClocksArticle from './articles/lamport-clocks';
import Home from './pages/Home';
import { parseRoute } from './lib/routing';

function App() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const syncRoute = () => {
      setRoute(parseRoute());
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);

    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  if (route.view === 'home') {
    return <Home />;
  }

  if (route.articleId === 'lamport-clocks') {
    return <LamportClocksArticle sectionId={route.sectionId} />;
  }

  return <WebMasteryArticle sectionId={route.sectionId} />;
}

export default App;
