import { apiSlice } from "../apiSlice";
const contactUsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    sendContactUs: build.mutation({
      query: (data) => ({
        url: "/contact-center",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSendContactUsMutation } = contactUsSlice;
