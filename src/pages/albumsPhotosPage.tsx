import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

interface IPhotos {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

const AlbumsPhotosPage = () => {
  const [photos, setPhotos] = useState<IPhotos[]>([]);
  const { id } = useParams();
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/photos');
        const data = await response.json();
        setPhotos(data);
      } catch {
        alert('Ошибка при запросе данных...');
      }
    }
    fetchData();
  }, []);

  const filteredPhotos = photos.filter((item) => item.albumId === Number(id));

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px' }}>Фотографии альбома: {id}</h2>
      {filteredPhotos.map((photo) => (
        <div key={photo.id} style={{ marginBottom: '20px', marginLeft: '20px' }}>
          <img src={photo.thumbnailUrl} alt={photo.title} />
        </div>
      ))}
    </div>
  );
};

export default AlbumsPhotosPage;
