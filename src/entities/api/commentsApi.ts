import { baseApi } from './baseApi';

interface IComment {
  id: number;
  body: string;
  email: string;
}

export const commentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getComments: build.query<IComment[], { id: number }>({
      query: ({ id }) => `/comments?postId=${id}`,
      providesTags: ['Comments'],
    }),
  }),
});

export const { useGetCommentsQuery } = commentsApi;
