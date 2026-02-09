import style from '../../../styles/PostCard.module.css';
import type React from 'react';
import type { IPost } from '../../../types/data';
import { useContext, useState } from 'react';
import { ThemeContext } from '../../../shared/lib/theme/ThemeContext';
import CommentList from '../../../widgets/CommentList/ui/CommentList';
type IPostCard = IPost;

const PostCard: React.FC<IPostCard> = (props) => {
  const { id, title, body, userId } = props;
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <article className={style[`post_card_${theme}`]}>
      <p className={style.post_number}>Пост: {id}</p>
      <h2 className={style.post_title}>{title}</h2>
      <p className={style.post_body}>{body}</p>
      <div className={style.post_user}>Автор: {userId}</div>
      <button className={style.comment_button} onClick={() => setIsOpen(!isOpen)}>
        Комментарии &#128172;
      </button>
      {isOpen && <CommentList postId={id} />}
    </article>
  );
};

export default PostCard;
