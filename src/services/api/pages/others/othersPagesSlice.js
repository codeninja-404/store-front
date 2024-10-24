import { apiSlice } from "../../apiSlice";

const othersPagesSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getPageData: build.query({
      query: (pageType) => ({
        url: `/${pageType}`,
        method: "GET",
      }),
      transformResponse: (response) => response.data[0]?.description,
    }),
  }),
});

export const { useGetPageDataQuery } = othersPagesSlice;
