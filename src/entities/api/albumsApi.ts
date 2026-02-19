import { baseApi } from './baseApi';

interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

export const albumsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAlbums: build.query<IAlbum[], void>({
      query: () => '/albums',
      providesTags: ['Albums'],
    }),
  }),
});

export const { useGetAlbumsQuery } = albumsApi;
