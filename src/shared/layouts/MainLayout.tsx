import style from '../../styles/MainLayout.module.css';
import Footer from '../../widgets/LayoutFooter/Footer';
import Header from '../../widgets/LayoutHeader/Header';
import PostList from '../../widgets/PostList/PostList';
import React, { memo } from 'react';
import { withLoading } from '../lib/hoc/withLoading';
import AppRoutes from '../../app/providers/router/routes';
import usePosts from '../../features/PostList/model/hooks/usePosts';

export const PostsWithLoading = withLoading(PostList);

const MainLayout: React.FC = () => {
  const { items, isLoading, theme } = usePosts();

  return (
    <div className={style[`app_${theme}`]}>
      <Header />
      <AppRoutes isLoading={isLoading} items={items} />
      <Footer />
    </div>
  );
};

export default memo(MainLayout);
