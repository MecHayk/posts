import style from '../../styles/PostList.module.css';
import type React from 'react';
import PostCard from '../../entities/post/ui/PostCard';
import type { IPost } from '../../types/data';

interface IPostList {
  items: IPost[];
}

const PostList: React.FC<IPostList> = (props) => {
  return (
    <div className={style.post_list}>
      {props.items.map((item) => (
        <PostCard key={item.id} {...item} />
      ))}
    </div>
  );
};

export default PostList;
