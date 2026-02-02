import style from '../../../styles/PostCard.module.css';
import type React from 'react';
import type { IPost } from '../../../types/data';
type IPostCard = IPost;

const PostCard: React.FC<IPostCard> = (props) => {
  const { id, title, body, userId } = props;
  return (
    <article className={style.post_card}>
      <p className={style.post_number}>Пост: {id}</p>
      <h2 className={style.post_title}>{title}</h2>
      <p className={style.post_body}>{body}</p>
      <div className={style.post_user}>Автор: {userId}</div>
    </article>
  );
};

export default PostCard;
