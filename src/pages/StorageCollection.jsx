// import storageCollection from "@/assets/storage-collection-img.png";
// import DeliveryMethod from "@/components/storage_collection/DeliveryMethod";
// import EnterAddress from "@/components/storage_collection/EnterAddress";
// import SelectDate from "@/components/storage_collection/SelectDate";
// import StorageDelivery from "@/components/storage_collection/StorageDelivery";
// import StorageSize from "@/components/storage_collection/StorageSize";
// import TermLength from "@/components/storage_collection/TermLength";
// import WareHouseFee from "@/components/storage_collection/WareHouseFee";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { GetApiProvider } from "@/context/ApiProvider";
// import { useLazyGetZipCodeLocationQuery } from "@/services/api/pages/zipCodeLocation";
// import Footer from "@/shared/footer/Footer";
// import Navbar from "@/shared/header/Navbar";
// import { useContext, useEffect, useRef, useState } from "react";
// import { Helmet } from "react-helmet-async";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import { Link, useLocation } from "react-router-dom";

// function StorageCollection() {
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const [zipCodeLocation, setZipCodeLocation] = useState(null);
//   let zipCode = queryParams?.get("zip") || zipCodeLocation;
//   const mainContentRef = useRef(null);

//   const [activeTab, setActiveTab] = useState(zipCode ? "storageSize" : "");
//   // const [scheduleModal, setScheduleModal] = useState(false);

//   const [completedSteps, setCompletedSteps] = useState({
//     storageSize: false,
//     termLength: false,
//     deliveryMethod: false,
//     enterAddress: false,
//     wareHouseFee: false,
//     selectDate: false,
//   });

//   const [stepData, setStepData] = useState({
//     storageSize: {},
//     termLength: {},
//     deliveryMethod: {},
//     enterAddress: {},
//     wareHouseFee: {},
//     selectDate: new Date(),
//   });

//   useEffect(() => {
//     const storedData = sessionStorage.getItem("storageCollectionData");
//     if (storedData) {
//       setStepData(JSON.parse(storedData));
//     }

//     // Ensure zipCode is set and tabs are updated once zipCode is available
//     if (zipCode) {
//       setActiveTab("storageSize");
//       if (mainContentRef.current) {
//         window.scrollTo({
//           top: mainContentRef.current.offsetTop,
//           behavior: "smooth",
//         });
//       }
//     }
//   }, [zipCode]);

//   // const scheduleModalRef = useRef(null);

//   const { lastServicesData } = useContext(GetApiProvider);

//   const handleNextStep = (currentStep, data) => {
//     setStepData((prev) => ({
//       ...prev,
//       [currentStep]: data,
//     }));

//     setCompletedSteps((prev) => ({
//       ...prev,
//       [currentStep]: true,
//     }));

//     if (currentStep === "storageSize") setActiveTab("termLength");
//     else if (currentStep === "termLength") setActiveTab("deliveryMethod");
//     else if (currentStep === "deliveryMethod") {
//       setActiveTab(data.id === 1 ? "wareHouseFee" : "enterAddress");
//     } else if (currentStep === "enterAddress") setActiveTab("selectDate");
//     else if (currentStep === "wareHouseFee") setActiveTab("selectDate");

//     // Save data to sessionStorage after the final step (Select Date)
//     if (currentStep === "selectDate") {
//       sessionStorage.setItem("storageCollectionData", JSON.stringify(stepData));
//     }
//   };

//   const handleTabChange = (value) => {
//     if (completedSteps[value] || value === "storageSize") {
//       setActiveTab(value);
//     }
//   };

//   // check zip code
//   const [getZipCodeLocation] = useLazyGetZipCodeLocationQuery();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   // handle zip code
//   const handleZipCode = async (formData) => {
//     try {
//       const response = await getZipCodeLocation(formData.zipCode);
//       if (response?.data?.zip_code) {
//         setZipCodeLocation(response.data.zip_code);

//         toast.success("Zip Code Found.");
//       } else {
//         toast.error(response?.error?.data?.message);
//       }
//     } catch (error) {
//       toast.error(error?.message);
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Storage Room - Storage Collection</title>
//       </Helmet>

//       <Navbar />
//       <main>
//         <div className="container h-[350px] lg:h-screen flex items-center ">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-center">
//             <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
//               <h1 className="text-3xl md:text-4xl lg:text-[65px] lg:leading-[65px] xl:text-[72px] font-bold xl:leading-[82px] mb-3">
//                 Getting a storage quote is simple
//               </h1>
//               <p>{lastServicesData?.description}</p>
//               {/* <Button asChild className="mx-auto lg:mr-auto lg:ml-0 mt-4">
//                 <Link to="/contact-us">Contact Now</Link>
//               </Button> */}
//               {!zipCode && (
//                 <div className=" mb-8 max-w-[300px] ">
//                   {/* get pricing form */}
//                   <form
//                     onSubmit={handleSubmit(handleZipCode)}
//                     className="flex relative mt-7 "
//                   >
//                     <Input
//                       name="zipCode"
//                       type="number"
//                       className="rounded-sm !min-w-[200px]"
//                       placeholder="Zip Code"
//                       {...register("zipCode", { required: true })}
//                     />

//                     <Button className="absolute right-0 top-1/2 -translate-y-1/2 rounded-sm rounded-tl-none rounded-bl-none z-10">
//                       Get Pricing
//                     </Button>
//                   </form>
//                   {errors.zipCode && (
//                     <span className="text-xs font-bold text-red-500">
//                       Zip Code Required!
//                     </span>
//                   )}
//                 </div>
//               )}
//             </div>
//             <img
//               className="lg:col-span-5 hidden lg:inline-block"
//               src={storageCollection}
//               alt=""
//             />
//           </div>
//         </div>

//         {/* {!zipCode && (
//           <div className="container mx-auto mb-8 !min-w-[300px] max-w-[400px] ">

//             <form
//               onSubmit={handleSubmit(handleZipCode)}
//               className="flex relative mt-7 "
//             >
//               <Input
//                 name="zipCode"
//                 type="number"
//                 className="rounded-sm !min-w-[200px]"
//                 placeholder="Zip Code"
//                 {...register("zipCode", { required: true })}
//               />

//               <Button className="absolute right-0 top-1/2 -translate-y-1/2 rounded-sm rounded-tl-none rounded-bl-none z-10">
//                 Get Pricing
//               </Button>
//             </form>
//             {errors.zipCode && (
//               <span className="text-xs font-bold text-red-500">
//                 Zip Code Required!
//               </span>
//             )}
//           </div>
//         )} */}

//         <div
//           ref={mainContentRef}
//           className="bg-[#F2F9FF] py-10 md:py-16 lg:py-20"
//         >
//           <div className="container mb-[50px] md:mb-[70px] lg:mb-[90px]">
//             <Tabs
//               value={activeTab}
//               onValueChange={handleTabChange}
//               className="w-full"
//             >
//               <TabsList className="mb-[280px] md:mb-[150px] relative z-50">
//                 <TabsTrigger
//                   value="storageSize"
//                   disabled={zipCode ? false : true}
//                 >
//                   Storage Size
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="termLength"
//                   disabled={!completedSteps.storageSize}
//                 >
//                   Term Length
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="deliveryMethod"
//                   disabled={!completedSteps.termLength}
//                 >
//                   Delivery Method
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="enterAddress"
//                   disabled={
//                     !completedSteps.deliveryMethod ||
//                     stepData.deliveryMethod.id === 1
//                   }
//                 >
//                   Enter Address
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="wareHouseFee"
//                   disabled={
//                     !completedSteps.enterAddress ||
//                     stepData.deliveryMethod.id === 1
//                   }
//                 >
//                   WareHouse Fee
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="selectDate"
//                   disabled={!completedSteps.wareHouseFee}
//                 >
//                   Select Date
//                 </TabsTrigger>
//               </TabsList>

//               <TabsContent value="storageSize">
//                 <StorageSize
//                   onComplete={(data) => handleNextStep("storageSize", data)}
//                   initialData={stepData.storageSize}
//                 />
//               </TabsContent>

//               <TabsContent value="termLength">
//                 <TermLength
//                   onComplete={(data) => handleNextStep("termLength", data)}
//                   initialData={stepData.termLength}
//                 />
//               </TabsContent>

//               <TabsContent value="deliveryMethod">
//                 <DeliveryMethod
//                   onComplete={(data) => handleNextStep("deliveryMethod", data)}
//                   initialData={stepData.deliveryMethod}
//                 />
//               </TabsContent>

//               <TabsContent value="enterAddress">
//                 <EnterAddress
//                   zipCode={zipCode}
//                   onComplete={(data) => handleNextStep("enterAddress", data)}
//                   initialData={stepData.enterAddress}
//                 />
//               </TabsContent>

//               <TabsContent value="wareHouseFee">
//                 <WareHouseFee
//                   onComplete={(data) => handleNextStep("wareHouseFee", data)}
//                   initialData={stepData.wareHouseFee}
//                   stepData={stepData}
//                 />
//               </TabsContent>

//               <TabsContent value="selectDate">
//                 <SelectDate
//                   onComplete={(data) => handleNextStep("selectDate", data)}
//                   initialData={stepData.selectDate}
//                   stepData={stepData}
//                 />
//               </TabsContent>
//             </Tabs>
//           </div>
//           <StorageDelivery />
//         </div>

//         {/* schedule modal */}
//         {/* <div className="relative">
//           {scheduleModal && (
//             <div
//               ref={scheduleModalRef}
//               className={`fixed right-14 bottom-[80px] z-50 bg-white rounded-md p-5 w-[400px] shadow-custom my-transition ${
//                 scheduleModal ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <h2 className="font-poppins text-2xl font-semibold text-center">
//                 Schedule a call back
//               </h2>
//               <Separator />
//               <Button
//                 variant="outline"
//                 className="rounded-md uppercase flex justify-center items-center mx-auto my-4"
//               >
//                 Call me now
//               </Button>

//               <div className="flex justify-center flex-wrap gap-2">
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   2:00 AM - 2:30 AM
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   2:30 AM - 3:00 AM
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   3:00 AM - 3:30 AM
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   4:00 AM - 4:30 AM
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   4:30 AM - 5:00 AM
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
//                 >
//                   5:30 AM - 5:30 AM
//                 </Button>
//               </div>

//               <form className="pt-6 md:pt-8 lg:pt-10 space-y-3">
//                 <div className="grid w-full items-center gap-1.5">
//                   <Label htmlFor="text">Full Name</Label>
//                   <Input type="text" id="fullName" />
//                 </div>

//                 <div className="grid w-full items-center gap-1.5">
//                   <Label htmlFor="phoneNumber">Phone Number</Label>
//                   <Input type="number" id="phoneNumber" />
//                 </div>

//                 <Button className="w-full">Confirm</Button>
//               </form>
//             </div>
//           )}
//           <div className="fixed bottom-5 right-14 ml-auto flex justify-end mt-8">
//             <Button
//               onClick={() => {
//                 setScheduleModal(!scheduleModal);
//               }}
//               className="rounded-full"
//             >
//               <Phone /> Talk with an expert
//             </Button>
//           </div>
//         </div> */}
//       </main>
//       <Footer />
//     </>
//   );
// }

// export default StorageCollection;
import storageCollection from "@/assets/storage-collection-img.png";
import DeliveryMethod from "@/components/storage_collection/DeliveryMethod";
import EnterAddress from "@/components/storage_collection/EnterAddress";
import SelectDate from "@/components/storage_collection/SelectDate";
import StorageSize from "@/components/storage_collection/StorageSize";
import TermLength from "@/components/storage_collection/TermLength";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GetApiProvider } from "@/context/ApiProvider";
import { useLazyGetZipCodeLocationQuery } from "@/services/api/pages/zipCodeLocation";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import { useContext, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useLocation } from "react-router-dom";

function StorageCollection() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [zipCodeLocation, setZipCodeLocation] = useState(null);
  let zipCode = queryParams?.get("zip") || zipCodeLocation;
  const mainContentRef = useRef(null);

  const [activeTab, setActiveTab] = useState(zipCode ? "storageSize" : "");
  const [completedSteps, setCompletedSteps] = useState({
    storageSize: false,
    termLength: false,
    deliveryMethod: false,
    enterAddress: false,
    selectDate: false,
  });

  const [stepData, setStepData] = useState({
    storageSize: {},
    termLength: {},
    deliveryMethod: {},
    enterAddress: {},
    selectDate: new Date(),
  });

  useEffect(() => {
    const storedData = sessionStorage.getItem("storageCollectionData");
    if (storedData) {
      setStepData(JSON.parse(storedData));
    }

    if (zipCode) {
      setActiveTab("storageSize");
      if (mainContentRef.current) {
        window.scrollTo({
          top: mainContentRef.current.offsetTop,
          behavior: "smooth",
        });
      }
    }
  }, [zipCode]);

  const { lastServicesData } = useContext(GetApiProvider);

  const handleNextStep = (currentStep, data) => {
    setStepData((prev) => ({
      ...prev,
      [currentStep]: data,
    }));

    setCompletedSteps((prev) => ({
      ...prev,
      [currentStep]: true,
    }));

    if (currentStep === "storageSize") setActiveTab("termLength");
    else if (currentStep === "termLength") setActiveTab("deliveryMethod");
    else if (currentStep === "deliveryMethod") {
      setActiveTab(data.id === 1 ? "selectDate" : "enterAddress");
    } else if (currentStep === "enterAddress") setActiveTab("selectDate");

    if (currentStep === "selectDate") {
      sessionStorage.setItem(
        "storageCollectionData",
        JSON.stringify({
          ...stepData,
          [currentStep]: data,
        })
      );
    }
  };

  const handleTabChange = (value) => {
    if (completedSteps[value] || value === "storageSize") {
      setActiveTab(value);
    }
  };

  const [getZipCodeLocation] = useLazyGetZipCodeLocationQuery();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleZipCode = async (formData) => {
    try {
      const response = await getZipCodeLocation(formData.zipCode);
      if (response?.data?.zip_code) {
        setZipCodeLocation(response.data.zip_code);
        toast.success("Zip Code Found.");
      } else {
        toast.error(response?.error?.data?.message || "Invalid Zip Code.");
      }
    } catch (error) {
      toast.error(error?.message || "An error occurred.");
    }
  };

  return (
    <>
      <Helmet>
        <title>Storage Room - Storage Collection</title>
      </Helmet>

      <Navbar />
      <main>
        <div className="container h-[350px] lg:h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-[65px] lg:leading-[65px] xl:text-[72px] font-bold xl:leading-[82px] mb-3">
                Getting a storage quote is simple
              </h1>
              <p>
                {lastServicesData?.description ||
                  "Enter your details to get a personalized storage quote."}
              </p>
              {!zipCode && (
                <div className="mb-8 max-w-[300px]">
                  <form
                    onSubmit={handleSubmit(handleZipCode)}
                    className="flex relative mt-7"
                  >
                    <Input
                      name="zipCode"
                      type="number"
                      className="rounded-sm !min-w-[200px]"
                      placeholder="Zip Code"
                      {...register("zipCode", { required: true })}
                    />
                    <Button className="absolute right-0 top-1/2 -translate-y-1/2 rounded-sm rounded-tl-none rounded-bl-none z-10">
                      Get Pricing
                    </Button>
                  </form>
                  {errors.zipCode && (
                    <span className="text-xs font-bold text-red-500">
                      Zip Code Required!
                    </span>
                  )}
                </div>
              )}
            </div>
            <img
              className="lg:col-span-5 hidden lg:inline-block"
              src={storageCollection}
              alt="Storage Collection"
            />
          </div>
        </div>

        <div
          ref={mainContentRef}
          className="bg-[#F2F9FF] py-10 md:py-16 lg:py-20"
        >
          <div className="container mb-[50px] md:mb-[70px] lg:mb-[90px]">
            <Tabs
              value={activeTab}
              onValueChange={handleTabChange}
              className="w-full"
            >
              <TabsList className="mb-[280px] md:mb-[150px] relative z-50">
                <TabsTrigger value="storageSize" disabled={!zipCode}>
                  Storage Size
                </TabsTrigger>
                <TabsTrigger
                  value="termLength"
                  disabled={!completedSteps.storageSize}
                >
                  Term Length
                </TabsTrigger>
                <TabsTrigger
                  value="deliveryMethod"
                  disabled={!completedSteps.termLength}
                >
                  Delivery Method
                </TabsTrigger>
                <TabsTrigger
                  value="enterAddress"
                  disabled={
                    !completedSteps.deliveryMethod ||
                    stepData.deliveryMethod.id === 1
                  }
                >
                  Enter Address
                </TabsTrigger>
                <TabsTrigger
                  value="selectDate"
                  disabled={
                    !completedSteps.deliveryMethod &&
                    !completedSteps.enterAddress
                  }
                >
                  Select Date
                </TabsTrigger>
              </TabsList>

              <TabsContent value="storageSize">
                <StorageSize
                  onComplete={(data) => handleNextStep("storageSize", data)}
                  initialData={stepData.storageSize}
                />
              </TabsContent>

              <TabsContent value="termLength">
                <TermLength
                  onComplete={(data) => handleNextStep("termLength", data)}
                  initialData={stepData.termLength}
                />
              </TabsContent>

              <TabsContent value="deliveryMethod">
                <DeliveryMethod
                  onComplete={(data) => handleNextStep("deliveryMethod", data)}
                  initialData={stepData.deliveryMethod}
                />
              </TabsContent>

              <TabsContent value="enterAddress">
                <EnterAddress
                  zipCode={zipCode}
                  onComplete={(data) => handleNextStep("enterAddress", data)}
                  initialData={stepData.enterAddress}
                />
              </TabsContent>

              <TabsContent value="selectDate">
                <SelectDate
                  onComplete={(data) => handleNextStep("selectDate", data)}
                  initialData={stepData.selectDate}
                  stepData={stepData}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default StorageCollection;
