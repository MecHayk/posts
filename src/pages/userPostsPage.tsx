import { useParams } from 'react-router';
import type { IPost } from '../types/data';
import PostCard from '../entities/post/ui/PostCard';

interface IUserPageProps {
  items: IPost[];
}

const UserPostsPage = ({ items }: IUserPageProps) => {
  const { id } = useParams();
  const post = items.filter((item) => item.userId === Number(id));

  if (!post) {
    return <h1>Посты не найдены...</h1>;
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Посты автора: {id}</h2>
      {post.map((item) => (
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
