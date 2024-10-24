import { apiSlice } from "../apiSlice";

const helpCenterSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getHelpCenter: build.query({
      query: () => ({
        url: `/help-centers`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get single view help center data
    getHelpCenterView: build.query({
      query: (id) => ({
        url: `/help-center/show/${id}`,
        method: "GET",
      }),
      // transformResponse: (response) => response,
    }),
  }),
});

export const { useGetHelpCenterQuery, useGetHelpCenterViewQuery } =
  helpCenterSlice;
