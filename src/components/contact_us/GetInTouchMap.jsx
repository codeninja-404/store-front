import { GetApiProvider } from "@/context/ApiProvider";
import { GoogleMap, LoadScript, MarkerF } from "@react-google-maps/api";

import { useContext } from "react";
import { Skeleton } from "../ui/skeleton";

const containerStyle = {
  width: "100%",
  height: "500px",
};

function GetInTouchMap({
  getLat = 37.437041393899676,
  getLng = -4.191635586788259,
}) {
  const center = {
    lat: getLat,
    lng: getLng,
  };

  const { getContactInformationData } = useContext(GetApiProvider);

  // Retrieve the Google Maps API key from context
  const googleMapApiKey = getContactInformationData?.google_map_api_key || "";

  // Conditionally render the map only if the API key is available
  if (!googleMapApiKey) {
    // Render the skeleton while loading
    return <Skeleton className="h-[500px] w-full" />;
  }

  return (
    <LoadScript googleMapsApiKey={googleMapApiKey}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
        <MarkerF position={center} />
      </GoogleMap>
    </LoadScript>
  );
}

export default GetInTouchMap;
