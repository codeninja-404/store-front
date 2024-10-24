import { apiSlice } from "../apiSlice";

const employeesSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getEmployees: build.query({
      query: () => ({
        url: `/employees`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get core values
    getCoreValues: build.query({
      query: () => ({
        url: `/core-values`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetEmployeesQuery, useGetCoreValuesQuery } = employeesSlice;
