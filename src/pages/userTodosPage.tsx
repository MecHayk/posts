import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

interface ITodos {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const UserTodosPage = () => {
  const [todos, setTodos] = useState<ITodos[]>([]);
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();

        setTodos(data);
      } catch {
        alert('Ошибка при запросе данных...');
      }
    }
    fetchData();
  }, []);

  const todoItem = todos.filter((item) => item.userId === Number(id));

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Задачи автора: {id}</h2>
      {todoItem.map((todo) => (
        <div>
          <p key={todo.id} style={{ marginBottom: '20px', marginLeft: '20px', cursor: 'pointer' }}>
            {todo.title} {todo.completed ? '✅' : '❌'}
          </p>
        </div>
      ))}
    </div>
  );
};

export default UserTodosPage;
