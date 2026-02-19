import { useParams } from 'react-router';
import { useGetPhotosQuery } from '../entities/api/photosApi';

const AlbumsPhotosPage = () => {
  const { id } = useParams();

  const { data: photosData } = useGetPhotosQuery();

  const filteredPhotos = photosData?.filter((item) => item.albumId === Number(id)) || [];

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
