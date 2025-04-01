// import { GetApiProvider } from "@/context/ApiProvider";
// import {
//   GoogleMap,
//   MarkerF,
//   StandaloneSearchBox,
//   useJsApiLoader,
// } from "@react-google-maps/api";
// import { forwardRef, useContext, useEffect, useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import { Button } from "../ui/button";
// import { Input } from "../ui/input";
// import { Label } from "../ui/label";
// import { MapPin } from "lucide-react";

// const GOOGLE_MAPS_LIBRARIES = ["places"];

// function EnterAddress({ onComplete, zipCode }) {
//   const { getContactInformationData } = useContext(GetApiProvider);
//   const inputAddressRef = useRef(null);
//   // Retrieve the Google Maps API key from context
//   const googleMapApiKey = getContactInformationData?.google_map_api_key; //import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

//   // console.log({ googleMapApiKey });

//   // const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
//   const [foundPlacesAddress, setFoundPlacesAddress] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   // Fetch latitude and longitude by zip code
//   // const getCoordinatesByZipCode = async (zipCode) => {
//   //   try {
//   //     const response = await axios.get(
//   //       `https://maps.googleapis.com/maps/api/geocode/json?address=${zipCode}&key=${googleMapApiKey}`
//   //     );
//   //     const location = response.data?.results[0]?.geometry.location;
//   //     setCoordinates({
//   //       lat: location.lat,
//   //       lng: location.lng,
//   //     });
//   //   } catch (error) {
//   //     console.error("Error fetching coordinates:", error);
//   //   }
//   // };

//   // useEffect(() => {
//   //   if (zipCode) {
//   //     getCoordinatesByZipCode(parseInt(zipCode));
//   //   }
//   // }, [zipCode]);

//   // handle form submit
//   const handleFormSubmit = (data) => {
//     onComplete({ data });
//     return;
//   };

//   // hanlde places changed
//   const handlePlacesChanged = () => {
//     // console.log("working...");
//     let address = inputAddressRef.current.getPlaces();
//     // console.log({ location: inputAddressRef.current });
//     // console.log({ address });
//     if (address.length > 0) {
//       setFoundPlacesAddress(address);
//     } else {
//       toast.error(`Places ${address} not found!`);
//     }
//   };

//   if (
//     googleMapApiKey &&
//     !getContactInformationData?.isContactInformationDataLoading
//   ) {
//     return (
//       <AddressSearch
//         handlePlacesChanged={handlePlacesChanged}
//         register={register}
//         apiKey={googleMapApiKey}
//         handleSubmit={handleSubmit}
//         handleFormSubmit={handleFormSubmit}
//         ref={inputAddressRef}
//         places={foundPlacesAddress}
//       />
//     );
//   }
//   return <h1>Loading...</h1>;
// }

// export default EnterAddress;

// const AddressSearch = forwardRef(function AddressSearch(
//   {
//     apiKey,
//     handlePlacesChanged,
//     register,
//     handleFormSubmit,
//     handleSubmit,
//     places,
//   },
//   ref
// ) {
//   const [isLoading, setIsLoading] = useState(true);
//   const { isLoaded, loadError } = useJsApiLoader({
//     id: "AddressSearhInputBox",
//     googleMapsApiKey: apiKey,
//     libraries: GOOGLE_MAPS_LIBRARIES,
//     preventGoogleFontsLoading: true,
//   });

//   useEffect(() => {
//     // console.log({ isLoaded, loadError });
//     if (loadError) {
//       setIsLoading(false);
//       console.error(loadError);
//     } else {
//       setIsLoading(!isLoaded);
//     }
//   }, [isLoaded, loadError]);

//   if (loadError) {
//     console.error(loadError);
//   }

//   if (isLoading) return <h2> Loading... </h2>;

//   return (
//     <section>
//       <div>
//         <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
//           Check availability & rate
//         </h1>
//         <p>
//           Enter the address where we will pick up your items. We’ll also send
//           your rates via email.
//         </p>

//         {/* storage term length */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 mt-8 md:mt-10 lg:mt-14">
//           {/* content */}
//           <div className="lg:col-span-7">
//             <form
//               onSubmit={handleSubmit(handleFormSubmit)}
//               className="grid lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6 items-end"
//             >
//               <div className="lg:col-span-7  space-y-1.5">
//                 <Label htmlFor="address">Address</Label>

//                 <StandaloneSearchBox
//                   id="AddressSearhInputBox"
//                   onLoad={(r) => {
//                     // console.log({ r });
//                     ref.current = r;
//                   }}
//                   onPlacesChanged={handlePlacesChanged}
//                   onComplete={(r) => console.log({ r })}
//                 >
//                   <div className="relative">
//                     <Input
//                       type="text"
//                       id="address"
//                       className="pl-10"
//                       {...register("address", {
//                         required: true,
//                       })}
//                     />

//                     <MapPin className="text-[#0C61E5] absolute top-1/2 -translate-y-1/2 left-2" />
//                   </div>
//                 </StandaloneSearchBox>
//                 {/* {errors.address && (
//                     <span className="text-red-500 text-xs font-semibold">
//                       Address is required!
//                     </span>
//                   )} */}
//               </div>
//               <div className="lg:col-span-5  space-y-1.5">
//                 <Label htmlFor="aptSuite">Apt / Suite</Label>
//                 <Input
//                   type="text"
//                   id="aptSuite"
//                   {...register("aptSuite", { required: true })}
//                 />
//                 {/* {errors.aptSuite && (
//                   <span className="text-red-500 text-xs font-semibold">
//                     Apt / Suite is required!
//                   </span>
//                 )} */}
//               </div>
//               <p className="lg:col-span-12">Start typing to find an address</p>
//               <div className="lg:col-span-5  space-y-1.5">
//                 <Label htmlFor="firstLastName">First & Last Name</Label>
//                 <Input
//                   type="text"
//                   id="firstLastName"
//                   {...register("firstLastName", { required: true })}
//                 />
//                 {/* {errors.firstLastName && (
//                   <span className="text-red-500 text-xs font-semibold">
//                     First & Last name is required!
//                   </span>
//                 )} */}
//               </div>
//               <div className="lg:col-span-5  space-y-1.5">
//                 <Label htmlFor="phone">Phone</Label>

//                 <Input
//                   type="number"
//                   id="phone"
//                   {...register("phone", { required: true })}
//                 />
//                 {/* {errors.phone && (
//                   <span className="text-red-500 text-xs font-semibold">
//                     Phone Number is required!
//                   </span>
//                 )} */}
//               </div>
//               <div className="lg:col-span-5  space-y-1.5">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   type="email"
//                   id="email"
//                   {...register("email", { required: true })}
//                 />
//                 {/* {errors.email && (
//                   <span className="text-red-500 text-xs font-semibold">
//                     Email is required!
//                   </span>
//                 )} */}
//               </div>
//               <Button className="lg:col-span-5 ml-auto">
//                 Check Availability
//               </Button>
//             </form>
//           </div>

//           {/* map */}
//           <div className="lg:col-span-5">
//             <GoogleMap
//               mapContainerStyle={{
//                 width: "100%",
//                 height: "500px",
//               }}
//               zoom={10}
//               center={{
//                 lat: places?.[0]?.geometry?.location?.lat() ?? 25.7617,
//                 lng: places?.[0]?.geometry?.location?.lng() ?? -80.1918,
//               }}
//             >
//               <MarkerF
//                 position={{
//                   lat: places?.[0]?.geometry?.location?.lat() ?? 25.7617,
//                   lng: places?.[0]?.geometry?.location?.lng() ?? -80.1918,
//                 }}
//               />
//             </GoogleMap>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// });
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
import { MapPin } from "lucide-react";

const GOOGLE_MAPS_LIBRARIES = ["places"];

function EnterAddress({ onComplete, zipCode }) {
  const { getContactInformationData } = useContext(GetApiProvider);
  const inputAddressRef = useRef(null);
  // Retrieve the Google Maps API key from context
  const googleMapApiKey = getContactInformationData?.google_map_api_key;

  const [foundPlacesAddress, setFoundPlacesAddress] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // handle form submit
  const handleFormSubmit = (data) => {
    onComplete({ data });
    return;
  };

  // hanlde places changed
  const handlePlacesChanged = () => {
    let address = inputAddressRef.current.getPlaces();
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

                    <MapPin className="text-[#0C61E5] absolute top-1/2 -translate-y-1/2 left-2" />
                  </div>
                </StandaloneSearchBox>
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="aptSuite">Apt / Suite</Label>
                <Input type="text" id="aptSuite" {...register("aptSuite")} />
              </div>
              <p className="lg:col-span-12">Start typing to find an address</p>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="firstLastName">First & Last Name</Label>
                <Input
                  type="text"
                  id="firstLastName"
                  {...register("firstLastName", { required: true })}
                />
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="phone">Phone</Label>

                <Input
                  type="number"
                  id="phone"
                  {...register("phone", { required: true })}
                />
              </div>
              <div className="lg:col-span-5  space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  {...register("email", { required: true })}
                />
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
                lat: places?.[0]?.geometry?.location?.lat() ?? 25.7617,
                lng: places?.[0]?.geometry?.location?.lng() ?? -80.1918,
              }}
            >
              <MarkerF
                position={{
                  lat: places?.[0]?.geometry?.location?.lat() ?? 25.7617,
                  lng: places?.[0]?.geometry?.location?.lng() ?? -80.1918,
                }}
              />
            </GoogleMap>
          </div>
        </div>
      </div>
    </section>
  );
});
