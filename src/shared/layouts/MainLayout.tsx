import style from '../../styles/MainLayout.module.css';
import Footer from '../../widgets/LayoutFooter/Footer';
import Header from '../../widgets/LayoutHeader/Header';
import PostList from '../../widgets/PostList/PostList';
import React, { useEffect, useState } from 'react';
import type { IPost } from '../../types/data';

const MainLayout: React.FC = () => {
  const [items, setItems] = useState<IPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <div className={style.main}>
      <Header />
      {isLoading ? <p>Загрузка постов...</p> : <PostList items={items} />}
      <Footer />
    </div>
  );
};

export default MainLayout;
