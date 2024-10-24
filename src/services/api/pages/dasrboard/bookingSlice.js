import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../../apiSlice";

const bookingSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // Get Bookings data
    getBookings: build.query({
      query: ({ delivery_type, status }) => ({
        url: `my-bookings`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        params: { delivery_type, status }, // Pass query parameters
      }),
      transformResponse: (response) => response.data.data,
      providesTags: ["BOOKINGS"],
    }),

    getSuccessBookings: build.query({
      query: () => ({
        url: `my-bookings`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.data.data,
      providesTags: ["SUCCESS_BOOKINGS"],
    }),
  }),
});

export const { useGetBookingsQuery, useGetSuccessBookingsQuery } = bookingSlice;
