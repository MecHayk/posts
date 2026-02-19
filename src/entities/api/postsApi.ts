import type { IPost } from '../../types/data';
import { baseApi } from './baseApi';

const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query<IPost[], void>({
      query: () => '/posts',
      providesTags: ['Posts'],
    }),

    getPostById: builder.query<IPost, number>({
      query: (id) => `/posts/${id}`,
      providesTags: (result, error, id) => [{ type: 'Posts', id }],
    }),

    getPostsByUserId: builder.query<IPost[], number>({
      query: (userId) => `/posts?userId=${userId}`,
      providesTags: (result, error, userId) => [{ type: 'Posts', id: userId }],
    }),

    updatePost: builder.mutation<IPost, Partial<IPost> & { id: number }>({
      query: ({ id, ...patch }) => ({
        url: `/posts/${id}`,
        method: 'PATCH',
        body: patch,
      }),

      invalidatesTags: (result, error, arg) => [{ type: 'Posts' as const, id: arg.id }],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useGetPostsByUserIdQuery,
  useUpdatePostMutation,
} = postsApi;
