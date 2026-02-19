import { baseApi } from './baseApi';

interface ITodos {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export const todoApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTodos: build.query<ITodos[], void>({
      query: () => `/todos`,
      providesTags: ['Todos'],
    }),
  }),
});

export const { useGetTodosQuery } = todoApi;
