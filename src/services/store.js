import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
// import { useDispatch, useSelector } from 'react-redux';

// API Slice
import { apiSlice } from "./api/apiSlice";

// Reducers
import authReducer from "./feature/authSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

// Combine reducers
const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  auth: authReducer,
});

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Required for redux-persist
    }).concat(apiSlice.middleware),
  devTools: import.meta.env.MODE === "development",
});

// Custom hooks for dispatch and selector
// export const useAppDispatch = () => useDispatch();
// export const useAppSelector = useSelector;

// Create persistor
export const persistor = persistStore(store);
