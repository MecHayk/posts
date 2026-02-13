import { useParams } from 'react-router';
import type { IPost } from '../types/data';
import PostCard from '../entities/post/ui/PostCard';

interface IPostsPageProps {
  items: IPost[];
}

const PostDetailPage = ({ items }: IPostsPageProps) => {
  const { id } = useParams();
  const post = items.find((item) => item.id === Number(id));

  if (!post) {
    return <h1>Пост не найден...</h1>;
  }
  return (
    <div>
      <h2 style={{ margin: '20px', textAlign: 'center' }}>Пост: {post.id}</h2>
      <PostCard id={post?.id} title={post?.title} body={post?.body} userId={post.userId} />
    </div>
  );
};

export default PostDetailPage;
