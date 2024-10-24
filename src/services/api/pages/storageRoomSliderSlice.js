import { apiSlice } from "../apiSlice";

const storageRoomSliderSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getStorageRoomSlider: build.query({
      query: () => ({
        url: `/career-sliders`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetStorageRoomSliderQuery } = storageRoomSliderSlice;
