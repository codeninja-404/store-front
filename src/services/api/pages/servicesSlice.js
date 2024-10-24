import { apiSlice } from "../apiSlice";

const servicesSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // get services data
    getServices: build.query({
      query: () => ({
        url: `/services`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get services details data
    getServiceDetails: build.query({
      query: (id) => ({
        url: `/services-details/${id}`,
        method: "GET",
      }),
    }),

    // get service types data
    getServiceTypes: build.query({
      query: () => ({
        url: `/service-types`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get service types details data
    getServiceTypesDetails: build.query({
      query: (id) => ({
        url: `/service-type-details/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetServiceDetailsQuery,
  useGetServiceTypesQuery,
  useGetServiceTypesDetailsQuery,
} = servicesSlice;
