import style from '../../styles/PostList.module.css';
import React from 'react';
import PostCard from '../../entities/post/ui/PostCard';
import type { IPost } from '../../types/data';

interface IPostList {
  items: IPost[];
}

const PostList: React.FC<IPostList> = (props) => {
  return (
    <div className={style.post_list}>
      {props.items.map((item) => (
        <React.Fragment key={item.id}>
          <PostCard key={item.id} {...item} />
        </React.Fragment>
      ))}
    </div>
  );
};

export default PostList;
