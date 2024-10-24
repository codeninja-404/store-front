import { apiSlice } from "../apiSlice";

const locationSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getLocations: build.query({
      query: () => ({
        url: `/locations`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetLocationsQuery } = locationSlice;
