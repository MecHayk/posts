import type { IPost } from '../../entities/model/types';

export type FilterType = 'all' | 'longest' | 'shortest';

export const filterByLength = (posts: IPost[], filter: FilterType): IPost[] => {
  if (posts.length === 0) return [];

  switch (filter) {
    case 'longest': {
      return [...posts].sort((a, b) => b.title.length - a.title.length);
    }
    case 'shortest': {
      return [...posts].sort((a, b) => a.title.length - b.title.length);
    }
    default:
      return posts;
  }
};
