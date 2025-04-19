import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.storageroom.ai/api",
  }),
  keepUnusedDataFor: 60, // Keep unused data for 60 seconds
  tagTypes: ["BOOKINGS", "RETURN_ITEMS", "HOLIDAYS"],
  endpoints: () => ({}),
});
