import { useParams } from 'react-router';
import PostCard from '../entities/post/ui/PostCard';
import { useGetPostsByUserIdQuery } from '../entities/api/postsApi';

const UserPostsPage = () => {
  const { id } = useParams();
  const { data: posts } = useGetPostsByUserIdQuery(Number(id));

  if (!posts) {
    return <p>Загрузка постов...</p>;
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Посты автора: {id}</h2>
      {posts?.map((item) => (
        <PostCard
          key={item.id}
          id={item.id}
          title={item.title}
          body={item.body}
          userId={item.userId}
        />
      ))}
    </div>
  );
};

export default UserPostsPage;
