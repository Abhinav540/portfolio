import { useState } from 'react';
import { RouterContext } from './routerContext.js';

export function Router({ children }) {
  const [currentPath, setCurrentPath] = useState('/');

  const navigate = (path) => {
    if (path === currentPath) return;
    setCurrentPath(path);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}


