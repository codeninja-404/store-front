import { useGetAboutUsQuery } from "@/services/api/pages/aboutUsSlice";
import { useGetEmployeesQuery } from "@/services/api/pages/employeesSlice";
import {
  useGetServicesQuery,
  useGetServiceTypesQuery,
} from "@/services/api/pages/servicesSlice";
import {
  useGetStoragesLengthQuery,
  useGetStoragesSizeQuery,
  useGetStoragesWarehouseQuery,
} from "@/services/api/pages/storage/storagesSlice";
import {
  useGetContactInformationQuery,
  useGetCopyrightsQuery,
  useGetLogoFaviconQuery,
  useGetSocialMediaLinksQuery,
} from "@/services/api/siteConfigarationsSlice";
import { createContext } from "react";
// create context api
export const GetApiProvider = createContext();

function ApiProvider({ children }) {
  // get service types data
  const { data: serviceTypesData, isLoading: isServiceTypesDataLoading } =
    useGetServiceTypesQuery();

  // get services data
  const { data: getServicesData, isLoading: isServicesDataLoading } =
    useGetServicesQuery();
  const lastServicesData = getServicesData?.[getServicesData.length - 1];

  // get copyright data
  const {
    data: getCopyrightData,
    isLoading: isCopyrightDataLoading,
    error: isCopyrightDataError,
  } = useGetCopyrightsQuery();

  // get site logo
  const { data: getLogoData, isLoading: isLogoDataLoading } =
    useGetLogoFaviconQuery();

  // get social links data
  const { data: getSocialLinksData, isLoading: isSocialLinksDataLoading } =
    useGetSocialMediaLinksQuery();

  // get contact information data
  const {
    data: getContactInformationData,
    isLoading: isContactInformationDataLoading,
  } = useGetContactInformationQuery({ refetchOnMountOrArgChange: true });

  // get about us data
  const { data: getAboutUsData, isLoading: isAboutUsDataLoading } =
    useGetAboutUsQuery();

  // get employees data
  const { data: getEmployeesData, isLoading: isEmployeesDataLoading } =
    useGetEmployeesQuery();

  // get storages size data
  const { data: getStoragesSizeData, isLoading: isStoragesSizeDataLoading } =
    useGetStoragesSizeQuery();

  // get storages size data
  const {
    data: getStoragesLengthData,
    isLoading: isStoragesLengthDataLoading,
  } = useGetStoragesLengthQuery();

  // get storages warehouse data
  const {
    data: getStoragesWarehouseData,
    isLoading: isStoragesWarehouseDataLoading,
  } = useGetStoragesWarehouseQuery();

  const siteServicesData = {
    // current data
    serviceTypesData,
    lastServicesData,
    getCopyrightData,
    getLogoData,
    getSocialLinksData,
    getContactInformationData,
    getAboutUsData,
    getEmployeesData,
    getStoragesLengthData,
    getStoragesWarehouseData,

    // loading data
    isCopyrightDataLoading,
    isServicesDataLoading,
    isServiceTypesDataLoading,
    isLogoDataLoading,
    isSocialLinksDataLoading,
    isContactInformationDataLoading,
    isAboutUsDataLoading,
    isEmployeesDataLoading,
    isStoragesSizeDataLoading,
    getStoragesSizeData,
    isStoragesLengthDataLoading,
    isStoragesWarehouseDataLoading,
  };

  return (
    <GetApiProvider.Provider value={siteServicesData}>
      {children}
    </GetApiProvider.Provider>
  );
}

export default ApiProvider;
