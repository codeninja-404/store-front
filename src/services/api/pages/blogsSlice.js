import { apiSlice } from "../apiSlice";

const blogsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getBlogs: build.query({
      query: () => ({
        url: `/blogs`,
        method: "GET",
      }),
    }),

    getBlogDetails: build.query({
      query: (id) => ({
        url: `/blog-details/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetBlogsQuery, useGetBlogDetailsQuery } = blogsSlice;
