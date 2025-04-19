import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../../apiSlice";

const returnSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    returnItem: build.mutation({
      query: (data) => ({
        url: `return-single-item`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
      transformResponse: (response) => response,
      providesTags: ["RETURN_ITEMS"],
    }),
    returnItems: build.query({
      query: ({ delivery_type, status, search }) => ({
        url: `my-returns?search=${search}&delivery_type=${delivery_type}&status=${status}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.data,
      providesTags: ["RETURN_ITEMS"],
    }),
    returnAllItem: build.mutation({
      query: (data) => ({
        url: `return-all-items`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
      transformResponse: (response) => response,
      providesTags: ["RETURN_ITEMS"],
    }),
    pay: build.mutation({
      query: (data) => ({
        url: `pay`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
      transformResponse: (response) => response,
    }),
  }),
});

export const {
  useReturnItemMutation,
  useReturnAllItemMutation,
  useReturnItemsQuery,
  usePayMutation,
} = returnSlice;
