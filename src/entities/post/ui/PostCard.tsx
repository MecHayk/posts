import style from '../../../styles/PostCard.module.css';
import type React from 'react';
import type { IPost } from '../../../types/data';
import { useContext } from 'react';
import { ThemeContext } from '../../../shared/lib/theme/ThemeContext';
type IPostCard = IPost;

const PostCard: React.FC<IPostCard> = (props) => {
  const { id, title, body, userId } = props;
  const { theme } = useContext(ThemeContext);
  return (
    <article className={style[`post_card_${theme}`]}>
      <p className={style.post_number}>Пост: {id}</p>
      <h2 className={style.post_title}>{title}</h2>
      <p className={style.post_body}>{body}</p>
      <div className={style.post_user}>Автор: {userId}</div>
    </article>
  );
};

export default PostCard;
