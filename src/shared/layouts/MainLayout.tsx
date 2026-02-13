import style from '../../styles/MainLayout.module.css';
import Footer from '../../widgets/LayoutFooter/Footer';
import Header from '../../widgets/LayoutHeader/Header';
import PostList from '../../widgets/PostList/PostList';
import React, { memo } from 'react';
// import type { IPost } from '../../types/data';
// import { ThemeContext } from '../lib/theme/ThemeContext';
import { withLoading } from '../lib/hoc/withLoading';
import AppRoutes from '../../app/providers/router/routes';
import usePosts from '../../features/PostList/model/hooks/usePosts';

export const PostsWithLoading = withLoading(PostList);

const MainLayout: React.FC = () => {
  // const [items, setItems] = useState<IPost[]>([]);

  // const [isLoading, setIsLoading] = useState(true);

  // const { theme } = useContext(ThemeContext);

  // useEffect(() => {
  //   async function fetchData() {
  //     try {
  //       const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  //       const data = await response.json();

  //       setItems(data);
  //       setIsLoading(false);
  //     } catch {
  //       alert('Ошибка при запросе данных...');
  //     }
  //   }
  //   fetchData();
  // }, [items]);

  const { items, isLoading, theme } = usePosts();

  return (
    <div className={style[`app_${theme}`]}>
      <Header />
      {/* <PostsWithLoading isLoading={isLoading} items={items} /> */}
      <AppRoutes isLoading={isLoading} items={items} />
      <Footer />
    </div>
  );
};

export default memo(MainLayout);
