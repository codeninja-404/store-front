import { apiSlice } from "../../apiSlice";

const storagesSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // storages size data get
    getStoragesSize: build.query({
      query: () => ({
        url: `/storages`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // storages length data get
    getStoragesLength: build.query({
      query: () => ({
        url: `/term-lengths`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // storages warehouse data get
    getStoragesWarehouse: build.query({
      query: () => ({
        url: `/wirehouses`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // get pickup information
    getPicupDeliveryInformation: build.query({
      query: () => ({
        url: `/pickup-delivery-charge`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
    }),

    // // get promo code
    getPromoCode: build.query({
      query: (promoCode) => ({
        url: `/promos`,
        params: { promo_code: promoCode },
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetStoragesSizeQuery,
  useGetStoragesLengthQuery,
  useGetStoragesWarehouseQuery,
  useGetPicupDeliveryInformationQuery,
  useLazyGetPromoCodeQuery,
} = storagesSlice;
