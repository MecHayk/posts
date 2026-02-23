import style from '../../styles/PostList.module.css';
import React, { memo, useMemo, useState } from 'react';
import PostCard from '../../entities/post/ui/PostCard';
import type { IPost } from '../../entities/model/types';
import { filterByLength, type FilterType } from '../../features/lib/filterByLength';
import PostLengthFilter from '../../features/ui/PostLengthFilter';
import usePosts from '../../features/PostList/model/hooks/usePosts';

interface IPostList {
  items: IPost[];
}

const PostList: React.FC<IPostList> = () => {
  const { items } = usePosts();

  const [filter, setFilter] = useState<FilterType>('all');

  const filteredPosts = useMemo(() => filterByLength(items, filter), [items, filter]);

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
