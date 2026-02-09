import style from '../../styles/PostList.module.css';
import React, { memo, useMemo, useState } from 'react';
import PostCard from '../../entities/post/ui/PostCard';
import type { IPost } from '../../types/data';
import { filterByLength, type FilterType } from '../../features/lib/filterByLength';
import PostLengthFilter from '../../features/ui/PostLengthFilter';

interface IPostList {
  items: IPost[];
}

const PostList: React.FC<IPostList> = (props) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const filteredPosts = useMemo(() => filterByLength(props.items, filter), [props.items, filter]);
  return (
    <div className={style.post_list}>
      <PostLengthFilter value={filter} onChange={setFilter} />
      {filteredPosts.map((item) => (
        <React.Fragment key={item.id}>
          <PostCard key={item.id} {...item} />
        </React.Fragment>
      ))}
    </div>
  );
};

export default memo(PostList);
