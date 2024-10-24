import { getCluttersAdminToken } from "@/hooks/handelAdminToken";
import { apiSlice } from "../apiSlice";

const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    adminLogin: build.mutation({
      query: (body) => ({
        url: `login`,
        method: "POST",
        body,
      }),
    }),
    adminLogout: build.mutation({
      query: () => ({
        url: `logout`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
    }),

    // user data get
    getUserData: build.query({
      query: () => ({
        url: `/client-profile`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
      }),
      transformResponse: (response) => response.profile,
    }),

    // create user account
    createUserAccount: build.mutation({
      query: (body) => ({
        url: `/register`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body,
      }),
    }),

    // forgot user password
    forgotPassword: build.mutation({
      query: (body) => ({
        url: `/forgot-password`,
        method: "POST",
        // headers: {
        //   "Content-Type": "application/json",
        // },
        body,
      }),
    }),

    // update profile
    updateProfile: build.mutation({
      query: (body) => ({
        url: `/update-profile`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body,
      }),
    }),

    // reset user password
    resetPassword: build.mutation({
      query: (data) => ({
        url: `/password-reset-store`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
    }),

    // change password
    changePassword: build.mutation({
      query: (data) => ({
        url: `/change-password`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${getCluttersAdminToken()}`,
        },
        body: data,
      }),
    }),
  }),
});

export const {
  useAdminLoginMutation,
  useAdminLogoutMutation,
  useGetUserDataQuery,
  useLazyGetUserDataQuery,
  useCreateUserAccountMutation,
  useForgotPasswordMutation,
  useUpdateProfileMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApiSlice;
