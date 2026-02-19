import { useParams } from 'react-router';
import { useGetTodosQuery } from '../entities/api/todosApi';

const UserTodosPage = () => {
  const { id } = useParams();

  const { data: todosData } = useGetTodosQuery();

  const todoItem = todosData?.filter((item) => item.userId === Number(id)) || [];

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Задачи автора: {id}</h2>
      {todoItem.map((todo) => (
        <div key={todo.id}>
          <p style={{ marginBottom: '20px', marginLeft: '20px', cursor: 'pointer' }}>
            {todo.title} {todo.completed ? '✅' : '❌'}
          </p>
        </div>
      ))}
    </div>
  );
};

export default UserTodosPage;
