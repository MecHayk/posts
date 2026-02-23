import { Route, Routes } from 'react-router';
import PostsPage from '../../../pages/postsPage';
import UserPostsPage from '../../../pages/userPostsPage';
import UserTodosPage from '../../../pages/userTodosPage';
import UserAlbumsPage from '../../../pages/userAlbumsPage';
import PostDetailPage from '../../../pages/postDetailPage';
import AlbumsPhotosPage from '../../../pages/albumsPhotosPage';
import type { IPost } from '../../../entities/model/types';
import type React from 'react';
import UserPage from '../../../pages/userPage';
import Profile from '../../../pages/profile';
import Settings from '../../../pages/settings';
import Logout from '../../../pages/logout';
import UsersPage from '../../../pages/usersPage';

interface AppRoutesProps {
  items: IPost[];
  isLoading: boolean;
}

const AppRoutes: React.FC<AppRoutesProps> = ({ items, isLoading }) => {
  const navigationRoutes = [
    { path: '/', element: <PostsPage items={items} isLoading={isLoading} /> },
    { path: '/users/:id', element: <UserPage /> },
    { path: '/users/:id/posts', element: <UserPostsPage /> },
    { path: '/users/:id/todos', element: <UserTodosPage /> },
    { path: '/users/:id/albums', element: <UserAlbumsPage /> },
    { path: '/posts/:id', element: <PostDetailPage /> },
    { path: '/albums/:id/photos', element: <AlbumsPhotosPage /> },
    { path: '/profile', element: <Profile /> },
    { path: '/settings', element: <Settings /> },
    { path: '/logout', element: <Logout /> },
    { path: '/allUsers', element: <UsersPage /> },
  ];
  return (
    <Routes>
      {navigationRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};

export default AppRoutes;
