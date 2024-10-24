import { apiSlice } from "../apiSlice";

const zipCodeLocation = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getZipCodeLocation: build.query({
      query: (zipCode) => ({
        url: `/check-zip-code`,
        params: { zip_code: zipCode },
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useLazyGetZipCodeLocationQuery } = zipCodeLocation;
