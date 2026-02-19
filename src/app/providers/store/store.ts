import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../../../entities/model/slice/postsSlice';
import usersReducer from '../../../entities/model/slice/usersSlice';
import { baseApi } from '../../../entities/api/baseApi';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    users: usersReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
