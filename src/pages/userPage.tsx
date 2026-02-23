import { useNavigate, useParams } from 'react-router';

const UserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Автор: {id}</h2>
      <p
        style={{ margin: '20px', cursor: 'pointer' }}
        onClick={() => navigate(`/users/${id}/posts`)}>
        Посты
      </p>
      <p
        style={{ margin: '20px', cursor: 'pointer' }}
        onClick={() => navigate(`/users/${id}/albums`)}>
        Альбомы
      </p>
      <p
        style={{ margin: '20px', cursor: 'pointer' }}
        onClick={() => navigate(`/users/${id}/todos`)}>
        ToDo
      </p>
    </div>
  );
};

export default UserPage;
