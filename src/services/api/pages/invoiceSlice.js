import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../apiSlice";

const invoiceSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getInvoices: build.query({
      query: () => ({
        url: `/invoices`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetInvoicesQuery } = invoiceSlice;
