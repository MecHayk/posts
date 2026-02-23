import { PostsWithLoading } from '../shared/layouts/MainLayout';
import type { IPost } from '../entities/model/types';

interface IPostsPageProps {
  items: IPost[];
  isLoading: boolean;
}

const PostsPage = ({ items, isLoading }: IPostsPageProps) => {
  return <PostsWithLoading items={items} isLoading={isLoading} />;
};

export default PostsPage;
