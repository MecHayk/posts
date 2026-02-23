import { baseApi } from './baseApi';
import type { IAlbum } from '../model/types';

export const albumsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAlbums: build.query<IAlbum[], void>({
      query: () => '/albums',
      providesTags: ['Albums'],
    }),
  }),
});

export const { useGetAlbumsQuery } = albumsApi;
