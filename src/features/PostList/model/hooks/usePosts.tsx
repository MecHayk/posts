import { useContext, useEffect, useState } from 'react';
import type { IPost } from '../../../../types/data';
import { ThemeContext } from '../../../../shared/lib/theme/ThemeContext';

const usePosts = () => {
  const [items, setItems] = useState<IPost[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();

        setItems(data);
        setIsLoading(false);
      } catch {
        alert('Ошибка при запросе данных...');
      }
    }
    fetchData();
  }, [items]);

  return {
    items,
    isLoading,
    theme,
  };
};

export default usePosts;
