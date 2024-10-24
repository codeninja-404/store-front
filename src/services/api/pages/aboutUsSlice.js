import { apiSlice } from "../apiSlice";

const aboutUsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getAboutUs: build.query({
      query: () => ({
        url: `/about-us`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetAboutUsQuery } = aboutUsSlice;
