import { GetApiProvider } from "@/context/ApiProvider";
import {
  GoogleMap,
  MarkerF,
  StandaloneSearchBox,
  useJsApiLoader,
} from "@react-google-maps/api";
import { forwardRef, useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const GOOGLE_MAPS_LIBRARIES = ["places"];

function EnterAddress({ onComplete, zipCode }) {
  const { getContactInformationData } = useContext(GetApiProvider);
  const inputAddressRef = useRef(null);
  // Retrieve the Google Maps API key from context
  const googleMapApiKey = getContactInformationData?.google_map_api_key; //import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // console.log({ googleMapApiKey });

  // const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
  const [foundPlacesAddress, setFoundPlacesAddress] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Fetch latitude and longitude by zip code
  // const getCoordinatesByZipCode = async (zipCode) => {
  //   try {
  //     const response = await axios.get(
  //       `https://maps.googleapis.com/maps/api/geocode/json?address=${zipCode}&key=${googleMapApiKey}`
  //     );
  //     const location = response.data?.results[0]?.geometry.location;
  //     setCoordinates({
  //       lat: location.lat,
  //       lng: location.lng,
  //     });
  //   } catch (error) {
  //     console.error("Error fetching coordinates:", error);
  //   }
  // };

  // useEffect(() => {
  //   if (zipCode) {
  //     getCoordinatesByZipCode(parseInt(zipCode));
  //   }
  // }, [zipCode]);

  // handle form submit
  const handleFormSubmit = (data) => {
    onComplete({ data });
    return;
  };

  // hanlde places changed
  const handlePlacesChanged = () => {
    // console.log("working...");
    let address = inputAddressRef.current.getPlaces();
    // console.log({ location: inputAddressRef.current });
    // console.log({ address });
    if (address.length > 0) {
      setFoundPlacesAddress(address);
    } else {
      toast.error(`Places ${address} not found!`);
    }
  };

  if (
    googleMapApiKey &&
    !getContactInformationData?.isContactInformationDataLoading
  ) {
    return (
      <AddressSearch
        handlePlacesChanged={handlePlacesChanged}
        register={register}
        apiKey={googleMapApiKey}
        handleSubmit={handleSubmit}
        handleFormSubmit={handleFormSubmit}
        ref={inputAddressRef}
        places={foundPlacesAddress}
      />
    );
  }
  return <h1>Loading...</h1>;
}

export default EnterAddress;

const AddressSearch = forwardRef(function AddressSearch(
  {
    apiKey,
    handlePlacesChanged,
    register,
    handleFormSubmit,
    handleSubmit,
    places,
  },
  ref
) {
  const [isLoading, setIsLoading] = useState(true);
  const { isLoaded, loadError } = useJsApiLoader({
    id: "AddressSearhInputBox",
    googleMapsApiKey: apiKey,
    libraries: GOOGLE_MAPS_LIBRARIES,
    preventGoogleFontsLoading: true,
  });

  useEffect(() => {
    // console.log({ isLoaded, loadError });
    if (loadError) {
      setIsLoading(false);
      console.error(loadError);
    } else {
      setIsLoading(!isLoaded);
    }
  }, [isLoaded, loadError]);

  if (loadError) {
    console.error(loadError);
  }

  if (isLoading) return <h2> Loading... </h2>;

  return (
    <section>
      <div>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
          Check availability & rate
        </h1>
        <p>
          Enter the address where we will pick up your items. We’ll also send
          your rates via email.
        </p>

        {/* storage term length */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 mt-8 md:mt-10 lg:mt-14">
          {/* content */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="grid lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6 items-end"
            >
              <div className="lg:col-span-7  space-y-1.5">
                <Label htmlFor="address">Address</Label>

                <StandaloneSearchBox
                  id="AddressSearhInputBox"
                  onLoad={(r) => {
                    // console.log({ r });
                    ref.current = r;
                  }}
                  onPlacesChanged={handlePlacesChanged}
                  onComplete={(r) => console.log({ r })}
                >
                  <div className="relative">
                    <Input
                      type="text"
                      id="address"
                      className="pl-10"
                      {...register("address", {
                        required: true,
                      })}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute top-1/2 -translate-y-1/2 left-2 "
                    >
                      <path
                        d="M11.3856 23.789C11.3856 23.789 11.3861 23.7894 12 23L12.6139 23.7894C12.2528 24.0702 11.7467 24.0699 11.3856 23.789Z"
                        fill="#0C61E5"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 6C9.79086 6 8 7.79086 8 10C8 12.2091 9.79086 14 12 14C14.2091 14 16 12.2091 16 10C16 7.79086 14.2091 6 12 6ZM10 10C10 8.89543 10.8954 8 12 8C13.1046 8 14 8.89543 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10Z"
                        fill="#0C61E5"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.3856 23.789L12 23C12.6139 23.7894 12.615 23.7885 12.615 23.7885L12.6169 23.7871L12.6231 23.7822L12.645 23.765C12.6638 23.7501 12.6909 23.7287 12.7258 23.7008C12.7954 23.6451 12.8961 23.5637 13.0233 23.4587C13.2776 23.2488 13.6385 22.944 14.0706 22.5599C14.9334 21.793 16.0867 20.7041 17.2433 19.419C18.397 18.1371 19.5731 16.639 20.4653 15.0528C21.3524 13.4758 22 11.7393 22 10C22 7.34784 20.9464 4.8043 19.0711 2.92893C17.1957 1.05357 14.6522 0 12 0C9.34784 0 6.8043 1.05357 4.92893 2.92893C3.05357 4.8043 2 7.34784 2 10C2 11.7393 2.64762 13.4758 3.53467 15.0528C4.42693 16.639 5.60303 18.1371 6.75671 19.419C7.91329 20.7041 9.06662 21.793 9.92939 22.5599C10.3615 22.944 10.7224 23.2488 10.9767 23.4587C11.1039 23.5637 11.2046 23.6451 11.2742 23.7008C11.3091 23.7287 11.3362 23.7501 11.355 23.765L11.3769 23.7822L11.3831 23.7871L11.3856 23.789ZM6.34315 4.34315C7.84344 2.84285 9.87827 2 12 2C14.1217 2 16.1566 2.84285 17.6569 4.34315C19.1571 5.84344 20 7.87827 20 10C20 11.2607 19.5226 12.6492 18.7222 14.0722C17.9269 15.486 16.853 16.8629 15.7567 18.081C14.6633 19.2959 13.5666 20.332 12.7419 21.0651C12.4576 21.3178 12.2065 21.5337 12 21.7078C11.7935 21.5337 11.5424 21.3178 11.2581 21.0651C10.4334 20.332 9.33671 19.2959 8.24329 18.081C7.14697 16.8629 6.07307 15.486 5.27783 14.0722C4.47738 12.6492 4 11.2607 4 10C4 7.87827 4.84285 5.84344 6.34315 4.34315Z"
                        fill="#0C61E5"
                      />
                    </svg>
                  </div>
                </StandaloneSearchBox>
                {/* {errors.address && (
                    <span className="text-red-500 text-xs font-semibold">
                      Address is required!
                    </span>
                  )} */}
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="aptSuite">Apt / Suite</Label>
                <Input
                  type="text"
                  id="aptSuite"
                  {...register("aptSuite", { required: true })}
                />
                {/* {errors.aptSuite && (
                  <span className="text-red-500 text-xs font-semibold">
                    Apt / Suite is required!
                  </span>
                )} */}
              </div>
              <p className="lg:col-span-12">Start typing to find an address</p>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="firstLastName">First & Last Name</Label>
                <Input
                  type="text"
                  id="firstLastName"
                  {...register("firstLastName", { required: true })}
                />
                {/* {errors.firstLastName && (
                  <span className="text-red-500 text-xs font-semibold">
                    First & Last name is required!
                  </span>
                )} */}
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="phone">Phone</Label>

                <Input
                  type="number"
                  id="phone"
                  {...register("phone", { required: true })}
                />
                {/* {errors.phone && (
                  <span className="text-red-500 text-xs font-semibold">
                    Phone Number is required!
                  </span>
                )} */}
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  {...register("email", { required: true })}
                />
                {/* {errors.email && (
                  <span className="text-red-500 text-xs font-semibold">
                    Email is required!
                  </span>
                )} */}
              </div>
              <Button className="lg:col-span-5 ml-auto">
                Check Availability
              </Button>
            </form>
          </div>

          {/* map */}
          <div className="lg:col-span-5">
            <GoogleMap
              mapContainerStyle={{
                width: "100%",
                height: "500px",
              }}
              zoom={10}
              center={{
                lat:
                  places?.[0]?.geometry?.location?.lat() ?? 37.437041393899676,
                lng:
                  places?.[0]?.geometry?.location?.lng() ?? -4.191635586788259,
              }}
            >
              <MarkerF
                position={{
                  lat:
                    places?.[0]?.geometry?.location?.lat() ??
                    37.437041393899676,
                  lng:
                    places?.[0]?.geometry?.location?.lng() ??
                    -4.191635586788259,
                }}
              />
            </GoogleMap>
          </div>
        </div>
      </div>
    </section>
  );
});
