import { createContext, useContext, useState } from 'react';

const RouterContext = createContext();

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

export function useRouter() {
  return useContext(RouterContext);
}


