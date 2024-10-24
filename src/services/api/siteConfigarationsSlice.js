import { apiSlice } from "./apiSlice";

const siteConfigationsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // get logo and favicons
    getLogoFavicon: build.query({
      query: () => ({
        url: `/logo-favicons`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get copyrights footer data
    getCopyrights: build.query({
      query: () => ({
        url: `/footers`,
        method: "GET",
      }),
      transformResponse: (response) => response.data[0],
    }),

    // get social media links
    getSocialMediaLinks: build.query({
      query: () => ({
        url: `/social-link`,
        method: "GET",
      }),
      transformResponse: (response) => response.data[0],
    }),

    // get contact information data
    getContactInformation: build.query({
      query: () => ({
        url: `/contact-us`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const {
  useGetLogoFaviconQuery,
  useGetCopyrightsQuery,
  useGetSocialMediaLinksQuery,
  useGetContactInformationQuery,
} = siteConfigationsSlice;
