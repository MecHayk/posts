import { baseApi } from './baseApi';
import type { ITodos } from '../model/types';

export const todoApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTodos: build.query<ITodos[], void>({
      query: () => `/todos`,
      providesTags: ['Todos'],
    }),
  }),
});

export const { useGetTodosQuery } = todoApi;
