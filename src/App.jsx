import './App.css';
import { useEffect, useState } from 'react';
import Header from './Header';
import MyProfile from './MyProfile';
import Home from './Home';
import Projects from './Projects';
import Education from './Education';
import Internship from './Internship';
import PartTimeJob from './PartTimeJob';
import Footer from './Footer';

const routes = {
  '/': Home,
  '/profile': MyProfile,
  '/projects': Projects,
  '/education': Education,
  '/internship': Internship,
  '/part-time-job': PartTimeJob,
};

const normalizeHashPath = (hash) => {
  if (!hash || hash === '#') {
    return '/';
  }

  const rawPath = hash.startsWith('#') ? hash.slice(1) : hash;
  const path = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return routes[path] ? path : '/';
};

function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizeHashPath(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(normalizeHashPath(window.location.hash));
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const CurrentPage = routes[currentPath] ?? Home;

  return (
    <div className="app-shell">
      <Header currentPath={currentPath} />
      <main className="page-shell">
        <CurrentPage key={currentPath} />
      </main>
    </div>
  );
}

export default App;