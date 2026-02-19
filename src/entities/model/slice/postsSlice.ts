import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IPost } from '../../../types/data';

const initialState = {
  posts: [] as IPost[],
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts(state, action: PayloadAction<IPost[]>) {
      state.posts = action.payload;
    },
  },
});

export const { setPosts } = postsSlice.actions;

export default postsSlice.reducer;
