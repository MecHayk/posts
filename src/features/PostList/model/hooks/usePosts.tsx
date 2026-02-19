import { useContext, useEffect } from 'react';
import { ThemeContext } from '../../../../shared/lib/theme/ThemeContext';
import { setPosts } from '../../../../entities/model/slice/postsSlice';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../../../app/providers/store/store';
import { useGetPostsQuery } from '../../../../entities/api/postsApi';

const usePosts = () => {
  const dispatch = useDispatch();

  const { theme } = useContext(ThemeContext);

  const items = useSelector((state: RootState) => state.posts.posts);

  const { data: posts, isLoading } = useGetPostsQuery();

  useEffect(() => {
    if (posts) {
      dispatch(setPosts(posts));
    }
  }, [posts, dispatch]);

  return {
    items,
    isLoading,
    theme,
  };
};

export default usePosts;
