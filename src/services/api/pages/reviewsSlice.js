import { apiSlice } from "../apiSlice";

const reviewsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getReviews: build.query({
      query: () => ({
        url: `/reviews`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetReviewsQuery } = reviewsSlice;
