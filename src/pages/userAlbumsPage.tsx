import { useNavigate, useParams } from 'react-router';
import { useGetAlbumsQuery } from '../entities/api/albumsApi';

const UserAlbumsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: albumsData } = useGetAlbumsQuery();

  const albumItem = albumsData?.filter((item) => item.userId === Number(id)) || [];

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
