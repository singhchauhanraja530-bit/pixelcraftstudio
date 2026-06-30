import { useEffect, useState } from 'react';

export function useTheme() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('light', !dark);
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
}