import { baseApi } from './baseApi';
import type { IPhotos } from '../model/types';

export const photosApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPhotos: build.query<IPhotos[], void>({
      query: () => '/photos',
      providesTags: ['Photos'],
    }),
  }),
});

export const { useGetPhotosQuery } = photosApi;
