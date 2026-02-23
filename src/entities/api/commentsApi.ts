import { baseApi } from './baseApi';
import type { IComment } from '../model/types';

export const commentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getComments: build.query<IComment[], { id: number }>({
      query: ({ id }) => `/comments?postId=${id}`,
      providesTags: ['Comments'],
    }),
  }),
});

export const { useGetCommentsQuery } = commentsApi;
