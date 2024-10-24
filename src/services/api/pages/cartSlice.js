import { apiSlice } from "../apiSlice";

const cartSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    makePayment: build.mutation({
      query: (data) => ({
        url: `/payment`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useMakePaymentMutation } = cartSlice;
