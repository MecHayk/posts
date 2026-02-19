import { useNavigate } from 'react-router';
import { useGetUsersQuery } from '../entities/api/usersApi';
import style from '../styles/Users.module.css';
import { ThemeContext } from '../shared/lib/theme/ThemeContext';
import { useContext } from 'react';

const UsersPage = () => {
  const { theme } = useContext(ThemeContext);
  const { data: usersData } = useGetUsersQuery();

  const navigate = useNavigate();

  return (
    <>
      <h2 style={{ textAlign: 'center', marginTop: '20px' }}>Пользователи</h2>
      <div className={style.user_list}>
        {usersData?.map((user) => (
          <div
            key={user.id}
            className={style[`user_card_${theme}`]}
            onClick={() => navigate(`/users/${user.id}`)}>
            <p className={style.name}>{user.name}</p>
            <p className={style.user_name}>{user.username}</p>
            <a href="#" className={style.email_user}>
              {user.email}
            </a>
          </div>
        ))}
      </div>
    </>
  );
};

export default UsersPage;
