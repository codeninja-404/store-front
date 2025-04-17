import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../../apiSlice";

const holidaySlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // Get Holidays
    getHolidays: build.query({
      query: () => ({
        url: `holidays`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.data,
      providesTags: ["HOLIDAYS"],
    }),
  }),
});

export const { useGetHolidaysQuery } = holidaySlice;
