import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../../apiSlice";

const consignSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    createConsignItem: build.mutation({
      query: (data) => ({
        url: "sell-single-item",
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["CONSIGN_ITEMS"],
    }),

    createAllConsignItems: build.mutation({
      query: (data) => ({
        url: "sell-all-items",
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["CONSIGN_ITEMS"],
    }),
  }),
});

export const {
  useCreateConsignItemMutation,
  useCreateAllConsignItemsMutation,
} = consignSlice;
