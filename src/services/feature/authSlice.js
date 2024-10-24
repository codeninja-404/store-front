// import { createSlice } from "@reduxjs/toolkit";
// import { removeCluttersAdminToken } from "../../hooks/handelAdminToken";

// // Initial state without TypeScript typing
// const initialState = {
//   users: null,
//   token: null,
//   role: null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     // Action to store authentication data
//     storeAuthData: (state, action) => {
//       state.users = action.payload.user;
//       state.token = action.payload.token;
//       state.role = action.payload.role;
//     },
//     // Action to handle logout
//     storeLogout: (state) => {
//       state.users = null;
//       state.token = null;
//       state.role = null;
//       removeCluttersAdminToken(); // Removes token on logout
//     },
//   },
// });

// // Export actions and reducer
// export const { storeAuthData, storeLogout } = authSlice.actions;
// export default authSlice.reducer;


// // import { createSlice } from '@reduxjs/toolkit';
// // import { removeCluttersAdminToken } from '../../hooks/handelAdminToken';

// // // Initial state without TypeScript typing
// // const initialState = {
// //   users: null,
// //   token: null,
// //   role: null,
// // };

// // const authSlice = createSlice({
// //   name: 'auth',
// //   initialState,
// //   reducers: {
// //     // Action to store authentication data
// //     storeAuthData: (state, action) => {
// //       state.users = action.payload.user;
// //       state.token = action.payload.token;
// //       state.role = action.payload.role;
// //     },
// //     // Action to handle logout
// //     storeLogout: (state) => {
// //       state.users = null;
// //       state.token = null;
// //       state.role = null;
// //       removeCluttersAdminToken(); // Removes token on logout
// //     }
// //   },
// // });

// // // Export actions and reducer
// // export const { storeAuthData, storeLogout ,  } = authSlice.actions;
// // export default authSlice.reducer;


// import { createSlice } from '@reduxjs/toolkit';
// import { removeCluttersAdminToken } from '../../hooks/handelAdminToken';

// // Initial state to include profile
// const initialState = {
//   token: null,
//   user: null,
//   role: null,
//   profile: {
//     name: null,
//     email: null,
//     phone: null,
//     image: null,
//   },
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     // Action to store authentication data
//     storeAuthData: (state, action) => {
//       state.profile = action.payload.profile; 
//       state.user = action.payload.user; 
//       state.token = action.payload.token;
//       state.role = action.payload.role;
//     },
//     // Action to handle logout
//     storeLogout: (state) => {
//       state.profile = null;
//       state.user = null;
//       state.token = null;
//       state.role = null;
//       removeCluttersAdminToken(); // Removes token on logout
//     }
//   },
// });

// // Export actions and reducer
// export const { storeAuthData, storeLogout } = authSlice.actions;
// export default authSlice.reducer;


import { removeCluttersAdminToken } from '@/hooks/handelAdminToken';
import { createSlice } from '@reduxjs/toolkit';


// Initial state to include profile
const initialState = {
  token: null,
  user: null,
  role: null,
  profile: {
    name: null,
    email: null,
    phone: null,
    image: null,
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Action to store authentication data
    storeAuthData: (state, action) => {
      const { token, user, role, profile } = action.payload;
      state.token = token;
      state.user = user;
      state.role = role;

      // Store profile data if available
      if (profile) {
        state.profile.name = profile.name || null;
        state.profile.email = profile.email || null;
        state.profile.phone = profile.phone || null;
        state.profile.image = profile.image || null;
      }
    },
    // Action to handle logout
    storeLogout: (state) => {
      // Reset all auth state
      state.token = null;
      state.user = null;
      state.role = null;
      state.profile = {
        name: null,
        email: null,
        phone: null,
        image: null,
      };
      removeCluttersAdminToken(); // Removes token on logout
    },
  },
});

// Export actions and reducer
export const { storeAuthData, storeLogout } = authSlice.actions;
export default authSlice.reducer;
