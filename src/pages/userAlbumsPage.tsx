import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

const UserAlbumsPage = () => {
  const [albums, setAlbums] = useState<IAlbum[]>([]);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/albums');
        const data = await response.json();

        setAlbums(data);
      } catch {
        alert('Ошибка при запросе данных...');
      }
    }
    fetchData();
  }, []);

  const albumItem = albums.filter((item) => item.userId === Number(id));

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Альбомы автора: {id}</h2>
      {albumItem.map((album) => (
        <div>
          <p
            style={{ marginBottom: '20px', marginLeft: '20px', cursor: 'pointer' }}
            key={album.id}
            onClick={() => navigate(`/albums/${album.id}/photos`)}>
            {album.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default UserAlbumsPage;
