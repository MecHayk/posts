import { useParams } from 'react-router';
import PostCard from '../entities/post/ui/PostCard';
import { useGetPostByIdQuery } from '../entities/api/postsApi';

const PostDetailPage = () => {
  const { id } = useParams();
  const { data: posts } = useGetPostByIdQuery(Number(id));

  if (!posts) {
    return <p>Загрузка поста...</p>;
  }
  return (
    <div>
      <h2 style={{ margin: '20px', textAlign: 'center' }}>Пост: {posts.id}</h2>
      <PostCard id={posts?.id} title={posts?.title} body={posts?.body} userId={posts.userId} />
    </div>
  );
};

export default PostDetailPage;
