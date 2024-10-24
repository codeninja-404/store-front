import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../../apiSlice";
const ticketSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getTicket: build.query({
      query: (data) => ({
        url: "/my-query",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data.data,
      }),
    }),

    postTicket: build.mutation({
      query: (data) => ({
        url: "/contact-center",
        method: "POST",
        body: data,
      }),
    }),

    getMyTickets: build.query({
      query: () => ({
        url: "/my-query",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const {
  useGetTicketQuery,
  usePostTicketMutation,
  useGetMyTicketsQuery,
} = ticketSlice;
