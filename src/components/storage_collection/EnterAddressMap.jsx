import { GetApiProvider } from "@/context/ApiProvider";
import { GoogleMap, MarkerF, useLoadScript } from "@react-google-maps/api";

import { useContext, useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

const containerStyle = {
  width: "100%",
  height: "500px",
};

function EnterAddressMap({
  getLat = 37.437041393899676,
  getLng = -4.191635586788259,
  mapId = "google_map_id",
}) {
  const center = {
    lat: getLat,
    lng: getLng,
  };

  const { getContactInformationData } = useContext(GetApiProvider);

  // Retrieve the Google Maps API key from context
  const googleMapApiKey = getContactInformationData?.google_map_api_key || "";

  // Conditionally render the map only if the API key is available
  if (
    !googleMapApiKey ||
    getContactInformationData?.isContactInformationDataLoading
  ) {
    return <Skeleton className="h-[500px] w-full" />;
  }

  return (
    <RenderMap
      id={mapId}
      mapContainerStyle={containerStyle}
      center={center}
      zoom={10}
    />
  );
}

export default EnterAddressMap;

const RenderMap = ({ id, mapApiKey, center, ...props }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { isLoaded, loadError } = useLoadScript({
    id,
    googleMapsApiKey: mapApiKey,
  });

  useEffect(() => {
    if (loadError) {
      setIsLoading(false);
      console.error(loadError);
    } else {
      setIsLoading(!isLoaded);
    }
  }, [isLoaded, loadError]);

  if (loadError) {
    console.log({ loadError });
  }

  if (isLoading) {
    return <h4>Loading...</h4>;
  }

  return (
    <GoogleMap center={center} {...props}>
      <MarkerF position={center} />
    </GoogleMap>
  );
};
