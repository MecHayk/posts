import { baseApi } from './baseApi';

interface IPhotos {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export const photosApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPhotos: build.query<IPhotos[], void>({
      query: () => '/photos',
      providesTags: ['Photos'],
    }),
  }),
});

export const { useGetPhotosQuery } = photosApi;
