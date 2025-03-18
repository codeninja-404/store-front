import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../apiSlice";

const productSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // Get all products
    getProducts: build.query({
      query: () => ({
        url: `/products`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      providesTags: ["PRODUCTS"],
    }),

   
  }),
});

export const {
  useGetProductsQuery,
 
} = productSlice;