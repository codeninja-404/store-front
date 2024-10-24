import { apiSlice } from "../apiSlice";

const faqSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getFaq: build.query({
      query: () => ({
        url: `/faq`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetFaqQuery } = faqSlice;
