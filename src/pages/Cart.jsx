// // import movePackRate from "@/assets/icons/cargo.png";
// // import delivery from "@/assets/icons/delivery.png";
// // import stripe from "@/assets/icons/payment/stripe.png";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { useMakePaymentMutation } from "@/services/api/pages/cartSlice";
// // import {
// //   useGetPicupDeliveryInformationQuery,
// //   useGetStoragesWarehouseQuery,
// //   useLazyGetPromoCodeQuery,
// // } from "@/services/api/pages/storage/storagesSlice";
// // import Footer from "@/shared/footer/Footer";
// // import Navbar from "@/shared/header/Navbar";
// // import * as RadioGroup from "@radix-ui/react-radio-group";
// // import moment from "moment";
// // import { useEffect, useRef, useState } from "react";
// // import { Helmet } from "react-helmet-async";
// // import { useForm } from "react-hook-form";
// // import toast from "react-hot-toast";
// // import { Navigate, useNavigate } from "react-router-dom";

// // function Cart() {
// //   const navigate = useNavigate();
// //   const [methods, setMethods] = useState("stripe");
// //   const [scheduleModal, setScheduleModal] = useState(false);
// //   const [discountPromoCode, setDiscountPromoCode] = useState(0);
// //   const [makePayment, { isLoading }] = useMakePaymentMutation();
// //   const {
// //     register,
// //     handleSubmit,
// //     formState: { errors },
// //   } = useForm();

// //   // useForm for promo code
// //   const {
// //     register: registerPromoCode,
// //     handleSubmit: handleSubmitPromoCode,
// //     formState: { errors: promoCodeError },
// //   } = useForm();

// //   const scheduleModalRef = useRef(null);

// //   const storageCollectionData = JSON.parse(
// //     sessionStorage.getItem("storageCollectionData")
// //   );

// //   if (!storageCollectionData) {
// //     return <Navigate to="/" replace={true} />;
// //   }

// //   const handleClickOutside = (event) => {
// //     if (
// //       scheduleModalRef.current &&
// //       !scheduleModalRef.current.contains(event.target)
// //     ) {
// //       setScheduleModal(false);
// //     }
// //   };

// //   useEffect(() => {
// //     document.addEventListener("mousedown", handleClickOutside);

// //     return () => {
// //       document.removeEventListener("mousedown", handleClickOutside);
// //     };
// //   }, []);

// //   const { data: getPickupMethodData } = useGetPicupDeliveryInformationQuery();
// //   const [getPromoCodeData] = useLazyGetPromoCodeQuery();
// //   const { data: getWarehouseFeeData } = useGetStoragesWarehouseQuery();

// //   const zipCode = storageCollectionData?.zipCode;
// //   const storageSize = storageCollectionData?.storageSize?.size;
// //   const termLength = storageCollectionData?.termLength?.termLength;
// //   const date = storageCollectionData?.selectDate;
// //   const address = storageCollectionData?.enterAddress?.data;
// //   const pickupAddress = storageCollectionData?.deliveryMethod;
// //   const warehouseFee = storageCollectionData?.wareHouseFee;

// //   let totalPrice =
// //     parseInt(storageSize?.price || 0) +
// //     parseInt(getWarehouseFeeData?.discount_fee || 0) +
// //     parseInt(getPickupMethodData?.discount_charge || 0);

// //   const validityCheckPromoCode = async (applyCouponCode) => {
// //     // console.log(applyCouponCode);
// //     try {
// //       const { data, success, message } = await getPromoCodeData(
// //         applyCouponCode.promoCode
// //       );
// //       if (data.error === 400) {
// //         toast.error(data?.message || "Promo code not valid!");
// //         return;
// //       }
// //       if (data.success) {
// //         setDiscountPromoCode(data.data);
// //         toast.success(`You have ${data.data} % discount.`);
// //       }
// //     } catch (error) {
// //       toast.error(error?.message || "Promo code not valid!");
// //     }
// //   };

// //   // payment data send to formdata
// //   const storageId = storageSize?.id;
// //   const termLengthId = termLength?.id;
// //   const deliveryType = pickupAddress?.method;
// //   const amount = pickupAddress?.price || 0;
// //   const finalAmount = totalPrice;
// //   const discountAmount = 0;
// //   const deliveryCharge = 0;

// //   const calcTotal = (price, discount, multi = 1) => {
// //     const p = Number(price ?? 0);
// //     const d = Number(discount ?? 0);
// //     const m = Number(multi ?? 0);
// //     return {
// //       total: (p - p * d * 0.01) * m,
// //       discount: price * discount * 0.01 * m,
// //     };
// //   };

// //   const priceCalc = calcTotal(
// //     storageCollectionData?.storageSize?.size?.price,
// //     storageCollectionData?.storageSize?.size?.discount_percentage,
// //     storageCollectionData?.termLength?.termLength?.no_of_month
// //   );

// //   // address
// //   let deliveryAddress = address?.address;
// //   let name = address?.firstLastName;
// //   let phone = address?.phone;
// //   let email = address?.email;

// //   const handleSubmitPayment = async (data) => {
// //     const formData = new FormData();

// //     formData.append("storage_id", storageId);
// //     formData.append("order_id", Math.floor(Math.random() * 1000000));
// //     formData.append("term_length", termLengthId);
// //     formData.append("delivery_type", deliveryType);
// //     formData.append("address", deliveryAddress || data?.enterAddress);
// //     formData.append("name", name || data?.fullName);
// //     formData.append("phone", phone || data?.phoneNumber);
// //     formData.append("email", email || data?.email);
// //     formData.append("currency", "usd");
// //     formData.append("status", "pending");
// //     // formData.append("amount", parseInt(storageSize?.price || finalAmount));
// //     formData.append(
// //       "amount",
// //       pickupAddress?.method === "You will deliver"
// //         ? priceCalc.total +
// //             Number(0) +
// //             Number(getWarehouseFeeData?.discount_fee ?? 0)
// //         : priceCalc.total +
// //             Number(getPickupMethodData?.discount_charge ?? 0) +
// //             Number(getWarehouseFeeData?.discount_fee ?? 0)
// //     );
// //     formData.append(
// //       "final_amount",
// //       pickupAddress?.method === "You will deliver"
// //         ? parseInt(
// //             (priceCalc.total +
// //               Number(0) +
// //               Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //               (1 - discountPromoCode / 100)
// //           )
// //         : parseInt(
// //             (priceCalc.total +
// //               Number(getPickupMethodData?.discount_charge ?? 0) +
// //               Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //               (1 - discountPromoCode / 100)
// //           )
// //     );
// //     formData.append(
// //       "discount_amount",
// //       pickupAddress?.method === "You will deliver"
// //         ? (priceCalc.total +
// //             Number(0) +
// //             Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //             (discountPromoCode / 100)
// //         : (priceCalc.total +
// //             Number(getPickupMethodData?.discount_charge ?? 0) +
// //             Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //             (discountPromoCode / 100)
// //     );
// //     formData.append(
// //       "Delivery_charge",
// //       pickupAddress?.method === "You will deliver"
// //         ? 0
// //         : getPickupMethodData?.discount_charge
// //     );
// //     formData.append("pickup_date", moment(date).format("YYYY-MM-DD"));
// //     formData.append("delivery_date", moment(date).format("YYYY-MM-DD"));
// //     formData.append("payment_method", methods);

// //     try {
// //       const res = await makePayment(formData).unwrap();

// //       // Redirect to the payment link for processing
// //       window.location.replace(res?.payment_link);

// //       if (res?.message) {
// //         navigate("/login");
// //       }
// //     } catch (error) {
// //       console.error(error);
// //       toast.error("Something went wrong");
// //     }
// //   };

// //   return (
// //     <>
// //       <Helmet>
// //         <title>Storage Room - Cart</title>
// //       </Helmet>
// //       <Navbar />
// //       {/* checkout content */}
// //       <main className="container grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-[70px]">
// //         {/* aside */}
// //         <aside className="lg:col-span-5 p-4 md:py-8 lg:py-[60px]">
// //           <div className="flex items-center gap-4 mb-8 md:mb-12 lg:mb-[70px]">
// //             <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
// //               Smart Storage Summary
// //             </h1>
// //             <button
// //               onClick={() => {
// //                 navigate(`/storage-collection?zip=${zipCode}`, {
// //                   replace: true,
// //                 });
// //               }}
// //               className="text-primary font-semibold"
// //             >
// //               Edit
// //             </button>
// //           </div>

// //           <div className="space-y-8 md:space-y-10 lg:space-y-12">
// //             <div className="flex justify-between items-center gap-4">
// //               <div className="flex items-center gap-3">
// //                 <div className="relative">
// //                   <img
// //                     className="w-[50px] h-[55px]"
// //                     src={termLength?.img_url}
// //                     alt=""
// //                   />
// //                   <span className="absolute top-1/2 left-1/2 -translate-x-1/2 font-bold text-base">
// //                     {termLength?.no_of_month}
// //                   </span>
// //                 </div>

// //                 <div className="space-y-1">
// //                   <h5 className="font-semibold text-lg">{`${storageSize?.width}' x ${storageSize?.height}' Unit`}</h5>
// //                   <h3 className="font-bold">{storageSize?.title}</h3>
// //                   <p className="text-sm">{termLength?.title}</p>
// //                   <p className="text-xs">{termLength?.short_title}</p>
// //                 </div>
// //               </div>
// //               <h5 className="font-semibold text-lg">
// //                 ${priceCalc.total.toFixed(2)}
// //                 <span className="pl-2 text-sm text-foreground/70">
// //                   (${storageSize?.price.toFixed(2)}/Mo)
// //                 </span>
// //                 <del className="block text-sm text-destructive">
// //                   - ${priceCalc?.discount.toFixed(2)} (
// //                   {
// //                     storageCollectionData?.storageSize?.size
// //                       ?.discount_percentage
// //                   }
// //                   %)
// //                 </del>
// //               </h5>
// //             </div>

// //             <div className="flex justify-between items-center gap-4">
// //               <div className="flex items-center gap-3">
// //                 <img src={movePackRate} alt="" />
// //                 <div className="space-y-1">
// //                   <h5 className="font-semibold text-lg">Pickup Charge</h5>
// //                 </div>
// //               </div>

// //               {pickupAddress?.method === "You will deliver" ? (
// //                 <h5 className="font-semibold text-lg">$0.00</h5>
// //               ) : (
// //                 <h5 className="font-semibold text-lg">
// //                   ${getPickupMethodData?.discount_charge.toFixed(2)}
// //                   <del className="block text-sm text-destructive">
// //                     - ${getPickupMethodData?.charge.toFixed(2)} (
// //                     {getPickupMethodData?.discount_percentage}%)
// //                   </del>
// //                 </h5>
// //               )}
// //             </div>
// //           </div>

// //           <div className="bg-[#F4F4F4] p-4 md:p-6 lg:p-8 rounded-md mt-10 md:mt-14 lg:mt-20 space-y-4">
// //             {pickupAddress?.method === "You will deliver" ? (
// //               <div className="flex justify-between items-center font-semibold text-lg">
// //                 <span>Total</span>
// //                 <span>
// //                   $
// //                   {(
// //                     priceCalc.total +
// //                     Number(0) +
// //                     Number(getWarehouseFeeData?.discount_fee ?? 0)
// //                   ).toFixed(2)}
// //                 </span>
// //               </div>
// //             ) : (
// //               <div className="flex justify-between items-center font-semibold text-lg">
// //                 <span>Total</span>
// //                 <span>
// //                   $
// //                   {(
// //                     priceCalc.total +
// //                     Number(getPickupMethodData?.discount_charge ?? 0) +
// //                     Number(getWarehouseFeeData?.discount_fee ?? 0)
// //                   ).toFixed(2)}
// //                 </span>
// //               </div>
// //             )}

// //             {discountPromoCode !== 0 && (
// //               <div className="flex justify-between items-center font-semibold text-lg">
// //                 <span>Discounted Price</span>
// //                 <span>
// //                   $
// //                   {(
// //                     (priceCalc.total +
// //                       (pickupAddress?.method === "You will deliver"
// //                         ? 0
// //                         : Number(getPickupMethodData?.discount_charge ?? 0)) +
// //                       Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //                     (discountPromoCode / 100)
// //                   ).toFixed(2)}
// //                 </span>
// //               </div>
// //             )}

// //             {discountPromoCode !== 0 && (
// //               <div className="flex justify-between items-center font-semibold text-lg">
// //                 <span>Final Amount</span>
// //                 <span>
// //                   $
// //                   {(
// //                     (priceCalc.total +
// //                       (pickupAddress?.method === "You will deliver"
// //                         ? 0
// //                         : Number(getPickupMethodData?.discount_charge ?? 0)) +
// //                       Number(getWarehouseFeeData?.discount_fee ?? 0)) *
// //                     (1 - discountPromoCode / 100)
// //                   ).toFixed(2)}
// //                 </span>
// //               </div>
// //             )}
// //           </div>

// //           {/* promo code */}
// //           <form
// //             onSubmit={handleSubmitPromoCode(validityCheckPromoCode)}
// //             className="pt-6 md:pt-8 lg:pt-10 "
// //           >
// //             <div className="grid w-full items-center gap-1.5">
// //               <Label htmlFor="promoCode">Promo Code</Label>
// //               <div className="flex items-center gap-4">
// //                 <Input
// //                   type="text"
// //                   id="promoCode"
// //                   {...registerPromoCode("promoCode", { required: true })}
// //                 />
// //                 <Button variant="outline">Apply</Button>
// //               </div>

// //               {promoCodeError.promoCode && (
// //                 <p className="text-red-500 text-xs">Promo code required!</p>
// //               )}
// //             </div>
// //           </form>
// //         </aside>

// //         {/* article */}
// //         <article className="lg:col-span-7 bg-[#F2F9FF] p-4 md:p-8 lg:p-[60px] relative">
// //           <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
// //             Review booking details
// //           </h1>

// //           <form onSubmit={handleSubmit(handleSubmitPayment)}>
// //             <div className="rounded-md bg-white mt-4 md:mt-6 lg:mt-8">
// //               {pickupAddress?.method === "You will deliver" ? (
// //                 <div className="p-4 md:p-6 lg:p-8">
// //                   <div className="text-lg font-semibold">
// //                     <h5>Contact</h5>
// //                     <div className="pt-6 md:pt-8 lg:pt-10 space-y-3">
// //                       <Input
// //                         type="text"
// //                         id="name"
// //                         placeholder="Full Name..."
// //                         {...register("fullName", { required: true })}
// //                       />
// //                       {errors.fullName && (
// //                         <span className="text-xs font-bold text-red-500">
// //                           Full Name is Required!
// //                         </span>
// //                       )}
// //                       <Input
// //                         type="email"
// //                         id="email"
// //                         placeholder="Email Address..."
// //                         {...register("email", { required: true })}
// //                       />
// //                       {errors.email && (
// //                         <span className="text-xs font-bold text-red-500">
// //                           Email is Required!
// //                         </span>
// //                       )}
// //                       <Input
// //                         type="number"
// //                         id="phoneNumber"
// //                         placeholder="Phone Number..."
// //                         {...register("phoneNumber", { required: true })}
// //                       />
// //                       {errors.phoneNumber && (
// //                         <span className="text-xs font-bold text-red-500">
// //                           Phone Number is Required!
// //                         </span>
// //                       )}
// //                       <Input
// //                         type="text"
// //                         id="address"
// //                         placeholder="Enter Address..."
// //                         {...register("enterAddress", { required: true })}
// //                       />
// //                       {errors.enterAddress && (
// //                         <span className="text-xs font-bold text-red-500">
// //                           Address is Required!
// //                         </span>
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>
// //               ) : (
// //                 <div className="p-4 md:p-6 lg:p-8">
// //                   <div className="flex items-center gap-4 justify-between text-lg font-semibold">
// //                     <h5>Contact</h5>
// //                     <span
// //                       onClick={() => {
// //                         navigate(`/storage-collection?zip=${zipCode}`, {
// //                           replace: true,
// //                         });
// //                       }}
// //                       className="font-medium text-primary cursor-pointer"
// //                     >
// //                       Edit
// //                     </span>
// //                   </div>
// //                   <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
// //                     <li>{address?.firstLastName}</li>
// //                     <li>{address?.email}</li>
// //                     <li>{address?.phone}</li>
// //                   </ul>
// //                 </div>
// //               )}

// //               <div className="p-4 md:p-6 lg:p-8">
// //                 <div className="flex items-center gap-4 justify-between text-lg font-semibold">
// //                   <h5>Pickup Address</h5>
// //                   <span
// //                     onClick={() => {
// //                       navigate(`/storage-collection?zip=${zipCode}`, {
// //                         replace: true,
// //                       });
// //                     }}
// //                     className="font-medium text-primary cursor-pointer"
// //                   >
// //                     Edit
// //                   </span>
// //                 </div>
// //                 <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
// //                   <li>{pickupAddress?.method}</li>
// //                 </ul>
// //               </div>
// //               <div className="p-4 md:p-6 lg:p-8">
// //                 <div className="flex items-center gap-4 justify-between text-lg font-semibold">
// //                   <h5>Delivery Date</h5>
// //                   <span
// //                     onClick={() => {
// //                       navigate(`/storage-collection?zip=${zipCode}`, {
// //                         replace: true,
// //                       });
// //                     }}
// //                     className="font-medium text-primary cursor-pointer"
// //                   >
// //                     Edit
// //                   </span>
// //                 </div>
// //                 <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
// //                   <li>{new Date(date).toDateString()}</li>
// //                 </ul>
// //               </div>
// //             </div>

// //             <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4 mt-10 md:mt-14 lg:mt-20">
// //               Stripe payment method
// //             </h1>
// //             <p className="flex items-center gap-2 lg:max-w-[450px]">
// //               You won’t be charged now, but we require a payment method to hold
// //               your appointment.
// //             </p>

// //             <div className="pt-6 md:pt-8 lg:pt-10 space-y-6 md:space-y-8 lg:space-y-10">
// //               <div className="flex gap-3">
// //                 <RadioGroup.Root
// //                   className="flex flex-col gap-2.5"
// //                   defaultValue={methods}
// //                   aria-label="View density"
// //                 >
// //                   <div className="flex items-center">
// //                     <RadioGroup.Item
// //                       className="size-[25px] cursor-default rounded-full bg-white shadow-[0_2px_10px] shadow-blackA4 outline-none hover:bg-violet3 focus:shadow-[0_0_0_2px] focus:shadow-primary"
// //                       value="stripe"
// //                       id="r1"
// //                       onChange={(e) => setMethods(e.target.value)}
// //                     >
// //                       <RadioGroup.Indicator className="relative flex size-full items-center justify-center after:block after:size-[11px] after:rounded-full after:bg-primary" />
// //                     </RadioGroup.Item>
// //                     <label
// //                       className="pl-[15px] text-[15px] leading-none text-white"
// //                       htmlFor="r1"
// //                     >
// //                       <img src={stripe} alt="stripe" height={100} width={150} />
// //                     </label>
// //                   </div>
// //                 </RadioGroup.Root>
// //               </div>

// //               <Button type="submit" className="w-full">
// //                 {isLoading ? "Processing..." : "Make Payment"}
// //               </Button>
// //             </div>
// //           </form>
// //         </article>
// //       </main>
// //       <Footer />
// //     </>
// //   );
// // }

// // export default Cart;

// import movePackRate from "@/assets/icons/cargo.png";

// import stripe from "@/assets/icons/payment/stripe.png";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useMakePaymentMutation } from "@/services/api/pages/cartSlice";
// import {
//   useGetPicupDeliveryInformationQuery,
//   useGetStoragesWarehouseQuery,
//   useLazyGetPromoCodeQuery,
// } from "@/services/api/pages/storage/storagesSlice";
// import { storeAuthData } from "@/services/feature/authSlice";
// import Footer from "@/shared/footer/Footer";
// import Navbar from "@/shared/header/Navbar";
// import * as RadioGroup from "@radix-ui/react-radio-group";
// import { PackageSearch } from "lucide-react";
// import moment from "moment";
// import { useEffect, useRef, useState } from "react";
// import { Helmet } from "react-helmet-async";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import { useDispatch } from "react-redux";
// import { Navigate, useNavigate } from "react-router-dom";

// function Cart() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [methods, setMethods] = useState("stripe");
//   const [scheduleModal, setScheduleModal] = useState(false);
//   const [discountPromoCode, setDiscountPromoCode] = useState(0);
//   const [makePayment, { isLoading }] = useMakePaymentMutation();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   // useForm for promo code
//   const {
//     register: registerPromoCode,
//     handleSubmit: handleSubmitPromoCode,
//     formState: { errors: promoCodeError },
//   } = useForm();

//   const scheduleModalRef = useRef(null);

//   const storageCollectionData = JSON.parse(
//     sessionStorage.getItem("storageCollectionData")
//   );

//   if (!storageCollectionData) {
//     return <Navigate to="/" replace={true} />;
//   }

//   const handleClickOutside = (event) => {
//     if (
//       scheduleModalRef.current &&
//       !scheduleModalRef.current.contains(event.target)
//     ) {
//       setScheduleModal(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const { data: getPickupMethodData } = useGetPicupDeliveryInformationQuery();
//   const [getPromoCodeData] = useLazyGetPromoCodeQuery();
//   const { data: getWarehouseFeeData } = useGetStoragesWarehouseQuery();
//   const token = localStorage.getItem("clutterAdminToken");

//   const zipCode = storageCollectionData?.zipCode;
//   const storageSize = storageCollectionData?.storageSize?.size;
//   const termLength = storageCollectionData?.termLength?.termLength;
//   const date = storageCollectionData?.selectDate;
//   const address = storageCollectionData?.enterAddress?.data;
//   const pickupAddress = storageCollectionData?.deliveryMethod;
//   const warehouseFee = storageCollectionData?.wareHouseFee;

//   // Include digital inventory cost from storage size
//   const digitalInventoryCost =
//     storageCollectionData?.storageSize?.digitalInventoryCost || 0;

//   // Calculate storage cost properly considering term length
//   const storageCostPerMonth = parseInt(storageSize?.price || 0);
//   const termMonths = parseInt(termLength?.no_of_month || 1);
//   const termDiscount = parseFloat(storageSize?.discount_percentage || 0) / 100;

//   // Basic storage cost calculation (monthly price × number of months - discount)
//   const rawStorageCost = storageCostPerMonth * termMonths;
//   const discountAmount = rawStorageCost * termDiscount;
//   const storageCost = rawStorageCost - discountAmount;

//   // Add in warehouse and pickup fees
//   const warehouseFeeAmount = parseInt(getWarehouseFeeData?.discount_fee || 0);
//   const pickupFeeAmount =
//     pickupAddress?.method === "You will deliver"
//       ? 0
//       : parseInt(getPickupMethodData?.discount_charge || 0);

//   // Calculate subtotal before promo code
//   const subtotal =
//     storageCost + warehouseFeeAmount + pickupFeeAmount + digitalInventoryCost;

//   // Calculate promo code discount
//   const promoCodeDiscount = subtotal * (discountPromoCode / 100);

//   // Final total after all discounts
//   const finalTotal = subtotal - promoCodeDiscount;

//   const validityCheckPromoCode = async (applyCouponCode) => {
//     try {
//       const { data, success, message } = await getPromoCodeData(
//         applyCouponCode.promoCode
//       );
//       if (data.error === 400) {
//         toast.error(data?.message || "Promo code not valid!");
//         return;
//       }
//       if (data.success) {
//         setDiscountPromoCode(data.data);
//         toast.success(`You have ${data.data}% discount.`);
//       }
//     } catch (error) {
//       toast.error(error?.message || "Promo code not valid!");
//     }
//   };

//   // Helper function for consistent calculation
//   const calcTotal = (price, discount, multi = 1) => {
//     const p = Number(price ?? 0);
//     const d = Number(discount ?? 0);
//     const m = Number(multi ?? 1);
//     return {
//       total: (p - p * d * 0.01) * m,
//       discount: p * d * 0.01 * m,
//     };
//   };

//   // Use our helper function
//   const priceCalc = calcTotal(
//     storageSize?.price,
//     storageSize?.discount_percentage,
//     termLength?.no_of_month
//   );

//   const handleSubmitPayment = async (data) => {
//     const formData = new FormData();

//     // Address information - use provided data if available or form input
//     let deliveryAddress = address?.address;
//     let name = address?.firstLastName;
//     let phone = address?.phone;
//     let email = address?.email;

//     // Basic order details
//     formData.append("storage_id", storageSize?.id);
//     formData.append("order_id", Math.floor(Math.random() * 1000000));
//     formData.append("term_length", termLength?.id);
//     formData.append("delivery_type", pickupAddress?.method);
//     formData.append("address", deliveryAddress || data?.enterAddress);
//     formData.append("name", name || data?.fullName);
//     formData.append("phone", phone || data?.phoneNumber);
//     formData.append("email", email || data?.email);
//     formData.append("currency", "usd");
//     formData.append("status", "pending");
//     if (!token) {
//       formData.append("password", data?.password);
//     }

//     // Payment calculations

//     // Include digital inventory in the total amount calculation
//     const totalBeforePromo =
//       priceCalc.total +
//       pickupFeeAmount +
//       warehouseFeeAmount +
//       digitalInventoryCost;

//     const promoDiscount = totalBeforePromo * (discountPromoCode / 100);
//     const finalPaymentAmount = totalBeforePromo - promoDiscount;

//     formData.append("amount", totalBeforePromo.toFixed(2));
//     formData.append("final_amount", finalPaymentAmount.toFixed(2));
//     formData.append("discount_amount", promoDiscount.toFixed(2));
//     formData.append("Delivery_charge", pickupFeeAmount.toFixed(2));

//     // Add digital inventory cost as a separate field
//     formData.append("digital_inventory_cost", digitalInventoryCost.toFixed(2));
//     formData.append(
//       "digital_inventory_items",
//       storageCollectionData?.storageSize?.itemCount || 0
//     );

//     // Dates
//     formData.append("pickup_date", moment(date).format("YYYY-MM-DD"));
//     formData.append("delivery_date", moment(date).format("YYYY-MM-DD"));
//     formData.append("payment_method", methods);

//     try {
//       const res = await makePayment(formData).unwrap();
//       const token = res?.token;
//       if (token) {
//         localStorage.setItem("clutterAdminToken", token);
//         dispatch(storeAuthData({ token }));
//       }

//       // Redirect to the payment link for processing
//       window.location.replace(res?.payment_link);
//       console.log(res);
//       if (res?.message) {
//         navigate("/dashboard");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong");
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Storage Room - Cart</title>
//       </Helmet>
//       <Navbar />
//       {/* checkout content */}
//       <main className="container grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-[70px]">
//         {/* aside */}
//         <aside className="lg:col-span-5 p-4 md:py-8 lg:py-[60px]">
//           <div className="flex items-center gap-4 mb-8 md:mb-12 lg:mb-[70px]">
//             <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
//               Smart Storage Summary
//             </h1>
//             <button
//               onClick={() => {
//                 navigate(`/storage-collection?zip=${zipCode}`, {
//                   replace: true,
//                 });
//               }}
//               className="text-primary font-semibold"
//             >
//               Edit
//             </button>
//           </div>

//           <div className="space-y-8 md:space-y-10 lg:space-y-12">
//             <div className="flex justify-between items-center gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="relative">
//                   <img
//                     className="w-[50px] h-[55px]"
//                     src={termLength?.img_url}
//                     alt=""
//                   />
//                   <span className="absolute top-1/2 left-1/2 -translate-x-1/2 font-bold text-base">
//                     {termLength?.no_of_month}
//                   </span>
//                 </div>

//                 <div className="space-y-1">
//                   <h5 className="font-semibold text-lg">{`${storageSize?.width}' x ${storageSize?.height}' Unit`}</h5>
//                   <h3 className="font-bold">{storageSize?.title}</h3>
//                   <p className="text-sm">{termLength?.title}</p>
//                   <p className="text-xs">{termLength?.short_title}</p>
//                 </div>
//               </div>
//               <h5 className="font-semibold text-lg">
//                 ${priceCalc.total.toFixed(2)}
//                 <span className="pl-2 text-sm text-foreground/70">
//                   (${storageSize?.price.toFixed(2)}/Mo)
//                 </span>
//                 <del className="block text-sm text-destructive">
//                   - ${priceCalc?.discount.toFixed(2)} (
//                   {storageSize?.discount_percentage}
//                   %)
//                 </del>
//               </h5>
//             </div>

//             {/* Digital Inventory Line Item (if selected) */}
//             {digitalInventoryCost > 0 && (
//               <div className="flex justify-between items-center gap-4">
//                 <div className="flex items-center gap-3">
//                   <div className="space-y-1">
//                     <div className="flex items-center gap-3">
//                       <PackageSearch size={53} className="text-gray-700" />{" "}
//                       <div className="space-y-1">
//                         <h5 className="font-semibold text-lg">
//                           Digital Inventory
//                         </h5>
//                       </div>
//                     </div>
//                     <h5 className="font-semibold text-lg"></h5>
//                     <p className="text-sm">
//                       {storageCollectionData?.storageSize?.itemCount} items at
//                       $0.50 each (one-time fee)
//                     </p>
//                   </div>
//                 </div>
//                 <h5 className="font-semibold text-lg ">
//                   ${digitalInventoryCost.toFixed(2)}
//                 </h5>
//               </div>
//             )}

//             <div className="flex justify-between items-center gap-4">
//               <div className="flex items-center gap-3">
//                 <img src={movePackRate} alt="" />
//                 <div className="space-y-1">
//                   <h5 className="font-semibold text-lg">Pickup Charge</h5>
//                 </div>
//               </div>

//               {pickupAddress?.method === "You will deliver" ? (
//                 <h5 className="font-semibold text-lg">$0.00</h5>
//               ) : (
//                 <h5 className="font-semibold text-lg">
//                   ${getPickupMethodData?.discount_charge.toFixed(2)}
//                   <del className="block text-sm text-destructive">
//                     - ${getPickupMethodData?.charge.toFixed(2)} (
//                     {getPickupMethodData?.discount_percentage}%)
//                   </del>
//                 </h5>
//               )}
//             </div>

//             {/* Warehouse Fee Line Item */}
//             {warehouseFeeAmount > 0 && (
//               <div className="flex justify-between items-center gap-4">
//                 <div className="flex items-center gap-3">
//                   <div className="space-y-1">
//                     <h5 className="font-semibold text-lg">Warehouse Fee</h5>
//                   </div>
//                 </div>
//                 <h5 className="font-semibold text-lg">
//                   ${warehouseFeeAmount.toFixed(2)}
//                 </h5>
//               </div>
//             )}
//           </div>

//           <div className="bg-[#F4F4F4] p-4 md:p-6 lg:p-8 rounded-md mt-10 md:mt-14 lg:mt-20 space-y-4">
//             {/* Subtotal */}
//             <div className="flex justify-between items-center font-semibold text-lg">
//               <span>Subtotal</span>
//               <span>${subtotal.toFixed(2)}</span>
//             </div>

//             {/* Promo code discount if applied */}
//             {discountPromoCode > 0 && (
//               <div className="flex justify-between items-center font-semibold text-lg text-destructive">
//                 <span>Promo Discount ({discountPromoCode}%)</span>
//                 <span>-${promoCodeDiscount.toFixed(2)}</span>
//               </div>
//             )}

//             {/* Final amount with all discounts applied */}
//             <div className="flex justify-between items-center font-bold text-xl pt-2 border-t border-gray-300">
//               <span>Total</span>
//               <span>${finalTotal.toFixed(2)}</span>
//             </div>
//           </div>

//           {/* promo code */}
//           <form
//             onSubmit={handleSubmitPromoCode(validityCheckPromoCode)}
//             className="pt-6 md:pt-8 lg:pt-10 "
//           >
//             <div className="grid w-full items-center gap-1.5">
//               <Label htmlFor="promoCode">Promo Code</Label>
//               <div className="flex items-center gap-4">
//                 <Input
//                   type="text"
//                   id="promoCode"
//                   {...registerPromoCode("promoCode", { required: true })}
//                 />
//                 <Button variant="outline">Apply</Button>
//               </div>

//               {promoCodeError.promoCode && (
//                 <p className="text-red-500 text-xs">Promo code required!</p>
//               )}
//             </div>
//           </form>
//         </aside>

//         {/* article */}
//         <article className="lg:col-span-7 bg-[#F2F9FF] p-4 md:p-8 lg:p-[60px] relative">
//           <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
//             Review booking details
//           </h1>

//           <form onSubmit={handleSubmit(handleSubmitPayment)}>
//             <div className="rounded-md bg-white mt-4 md:mt-6 lg:mt-8">
//               {pickupAddress?.method === "You will deliver" ? (
//                 <div className="p-4 md:p-6 lg:p-8">
//                   <div className="text-lg font-semibold">
//                     <h5>Contact</h5>
//                     <div className="pt-6 md:pt-8 lg:pt-10 space-y-3 flex flex-col">
//                       <label htmlFor="name" className="font-medium">
//                         Full Name:
//                       </label>
//                       <Input
//                         type="text"
//                         id="name"
//                         placeholder="Full Name..."
//                         {...register("fullName", { required: true })}
//                       />
//                       {errors.fullName && (
//                         <span className="text-xs font-bold text-red-500">
//                           Full Name is Required!
//                         </span>
//                       )}

//                       <label htmlFor="email" className="font-medium">
//                         Email Address:
//                       </label>
//                       <Input
//                         type="email"
//                         id="email"
//                         placeholder="Email Address..."
//                         {...register("email", { required: true })}
//                       />
//                       {errors.email && (
//                         <span className="text-xs font-bold text-red-500">
//                           Email Address is Required!
//                         </span>
//                       )}

//                       {!token && (
//                         <>
//                           <label htmlFor="password" className="font-medium">
//                             Password:
//                           </label>
//                           <Input
//                             type="password"
//                             id="password"
//                             placeholder="Create a password"
//                             {...register("password", { required: true })}
//                           />
//                           {errors.password && (
//                             <span className="text-xs font-bold text-red-500">
//                               Password is Required!
//                             </span>
//                           )}
//                         </>
//                       )}

//                       <label htmlFor="phoneNumber" className="font-medium">
//                         Phone Number:
//                       </label>
//                       <Input
//                         type="number"
//                         id="phoneNumber"
//                         placeholder="Phone Number..."
//                         {...register("phoneNumber", { required: true })}
//                       />
//                       {errors.phoneNumber && (
//                         <span className="text-xs font-bold text-red-500">
//                           Phone Number is Required!
//                         </span>
//                       )}

//                       <label htmlFor="address" className="font-medium">
//                         Address:
//                       </label>
//                       <Input
//                         type="text"
//                         id="address"
//                         placeholder="Enter Address..."
//                         {...register("enterAddress", { required: true })}
//                       />
//                       {errors.enterAddress && (
//                         <span className="text-xs font-bold text-red-500">
//                           Address is Required!
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="p-4 md:p-6 lg:p-8">
//                   <div className="flex items-center gap-4 justify-between text-lg font-semibold">
//                     <h5>Contact</h5>
//                     <span
//                       onClick={() => {
//                         navigate(`/storage-collection?zip=${zipCode}`, {
//                           replace: true,
//                         });
//                       }}
//                       className="font-medium text-primary cursor-pointer"
//                     >
//                       Edit
//                     </span>
//                   </div>
//                   <ul className="mt-2 flex flex-col space-y-2 text-muted-foreground text-sm">
//                     <li className="flex flex-col gap-2">
//                       <span className="font-medium">Name:</span>
//                       {address?.firstLastName}
//                     </li>
//                     <li className="flex flex-col gap-2">
//                       <span className="font-medium">Email:</span>
//                       {address?.email}
//                     </li>
//                     <li className="flex flex-col gap-2">
//                       {!token && (
//                         <>
//                           <label htmlFor="password" className="font-medium">
//                             Password:
//                           </label>
//                           <Input
//                             type="password"
//                             id="password"
//                             placeholder="Create a password"
//                             {...register("password", { required: true })}
//                           />
//                           {errors.password && (
//                             <span className="text-xs font-bold text-red-500">
//                               Password is required!
//                             </span>
//                           )}
//                         </>
//                       )}
//                     </li>
//                     <li className="flex flex-col gap-2">
//                       <span className="font-medium">Phone:</span>
//                       {address?.phone}
//                     </li>
//                   </ul>
//                 </div>
//               )}

//               <div className="p-4 md:p-6 lg:p-8">
//                 <div className="flex items-center gap-4 justify-between text-lg font-semibold">
//                   <h5>Pickup Address</h5>
//                   <span
//                     onClick={() => {
//                       navigate(`/storage-collection?zip=${zipCode}`, {
//                         replace: true,
//                       });
//                     }}
//                     className="font-medium text-primary cursor-pointer"
//                   >
//                     Edit
//                   </span>
//                 </div>
//                 <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
//                   <li>{pickupAddress?.method}</li>
//                 </ul>
//               </div>

//               {/* Display Digital Inventory details if selected */}
//               {digitalInventoryCost > 0 && (
//                 <div className="p-4 md:p-6 lg:p-8">
//                   <div className="flex items-center gap-4 justify-between text-lg font-semibold">
//                     <h5>Digital Inventory</h5>
//                     <span
//                       onClick={() => {
//                         navigate(`/storage-collection?zip=${zipCode}`, {
//                           replace: true,
//                         });
//                       }}
//                       className="font-medium text-primary cursor-pointer"
//                     >
//                       Edit
//                     </span>
//                   </div>
//                   <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
//                     <li>
//                       {storageCollectionData?.storageSize?.itemCount} items at
//                       $0.50 each
//                     </li>
//                     <li>Total: ${digitalInventoryCost.toFixed(2)}</li>
//                   </ul>
//                 </div>
//               )}

//               <div className="p-4 md:p-6 lg:p-8">
//                 <div className="flex items-center gap-4 justify-between text-lg font-semibold">
//                   <h5>Pickup Date</h5>
//                   <span
//                     onClick={() => {
//                       navigate(`/storage-collection?zip=${zipCode}`, {
//                         replace: true,
//                       });
//                     }}
//                     className="font-medium text-primary cursor-pointer"
//                   >
//                     Edit
//                   </span>
//                 </div>
//                 <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
//                   <li>{new Date(date).toDateString()}</li>
//                 </ul>
//               </div>
//             </div>

//             <h1 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4 mt-10 md:mt-14 lg:mt-20">
//               Stripe payment method
//             </h1>
//             <p className="flex items-center gap-2 lg:max-w-[450px]">
//               You won't be charged now, but we require a payment method to hold
//               your appointment.
//             </p>

//             <div className="pt-6 md:pt-8 lg:pt-10 space-y-6 md:space-y-8 lg:space-y-10">
//               <div className="flex gap-3">
//                 <RadioGroup.Root
//                   className="flex flex-col gap-2.5"
//                   defaultValue={methods}
//                   aria-label="View density"
//                 >
//                   <div className="flex items-center">
//                     <RadioGroup.Item
//                       className="size-[25px] cursor-default rounded-full bg-white shadow-[0_2px_10px] shadow-blackA4 outline-none hover:bg-violet3 focus:shadow-[0_0_0_2px] focus:shadow-primary"
//                       value="stripe"
//                       id="r1"
//                       onChange={(e) => setMethods(e.target.value)}
//                     >
//                       <RadioGroup.Indicator className="relative flex size-full items-center justify-center after:block after:size-[11px] after:rounded-full after:bg-primary" />
//                     </RadioGroup.Item>
//                     <label
//                       className="pl-[15px] text-[15px] leading-none text-white"
//                       htmlFor="r1"
//                     >
//                       <img src={stripe} alt="stripe" height={100} width={150} />
//                     </label>
//                   </div>
//                 </RadioGroup.Root>
//               </div>

//               <Button type="submit" className="w-full">
//                 {isLoading ? "Processing..." : "Make Payment"}
//               </Button>
//             </div>
//           </form>
//         </article>
//       </main>
//       <Footer />
//     </>
//   );
// }

// export default Cart;
import movePackRate from "@/assets/icons/cargo.png";
import stripe from "@/assets/icons/payment/stripe.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMakePaymentMutation } from "@/services/api/pages/cartSlice";
import {
  useGetPicupDeliveryInformationQuery,
  useGetStoragesWarehouseQuery,
  useLazyGetPromoCodeQuery,
} from "@/services/api/pages/storage/storagesSlice";
import { storeAuthData } from "@/services/feature/authSlice";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { PackageSearch } from "lucide-react";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [methods, setMethods] = useState("stripe");
  const [scheduleModal, setScheduleModal] = useState(false);
  const [discountPromoCode, setDiscountPromoCode] = useState(0);
  const [makePayment, { isLoading }] = useMakePaymentMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // useForm for promo code
  const {
    register: registerPromoCode,
    handleSubmit: handleSubmitPromoCode,
    formState: { errors: promoCodeError },
  } = useForm();

  const scheduleModalRef = useRef(null);

  const storageCollectionData = JSON.parse(
    sessionStorage.getItem("storageCollectionData")
  );

  if (!storageCollectionData) {
    return <Navigate to="/" replace={true} />;
  }

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const handleClickOutside = (event) => {
    if (
      scheduleModalRef.current &&
      !scheduleModalRef.current.contains(event.target)
    ) {
      setScheduleModal(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { data: getPickupMethodData } = useGetPicupDeliveryInformationQuery();
  const [getPromoCodeData] = useLazyGetPromoCodeQuery();
  const { data: getWarehouseFeeData } = useGetStoragesWarehouseQuery();
  const token = localStorage.getItem("clutterAdminToken");

  const zipCode = storageCollectionData?.zipCode;
  const storageSize = storageCollectionData?.storageSize?.size;
  const termLength = storageCollectionData?.termLength?.termLength;
  const date = storageCollectionData?.selectDate;
  const address = storageCollectionData?.enterAddress?.data;
  const pickupAddress = storageCollectionData?.deliveryMethod;
  const warehouseFee = storageCollectionData?.wareHouseFee;

  // Include digital inventory cost from storage size
  const digitalInventoryCost =
    storageCollectionData?.storageSize?.digitalInventoryCost || 0;

  // Calculate storage cost properly considering term length
  const storageCostPerMonth = parseInt(storageSize?.price || 0);
  const termMonths = parseInt(termLength?.no_of_month || 1);
  const termDiscount = parseFloat(storageSize?.discount_percentage || 0) / 100;

  // Basic storage cost calculation (monthly price × number of months - discount)
  const rawStorageCost = storageCostPerMonth * termMonths;
  const discountAmount = rawStorageCost * termDiscount;
  const storageCost = rawStorageCost - discountAmount;

  // Add in warehouse and pickup fees
  const warehouseFeeAmount = parseInt(getWarehouseFeeData?.discount_fee || 0);
  const pickupFeeAmount =
    pickupAddress?.method === "You will deliver"
      ? 0
      : parseInt(getPickupMethodData?.discount_charge || 0);

  // Calculate subtotal before promo code
  const subtotal =
    storageCost + warehouseFeeAmount + pickupFeeAmount + digitalInventoryCost;

  // Calculate promo code discount
  const promoCodeDiscount = subtotal * (discountPromoCode / 100);

  // Final total after all discounts
  const finalTotal = subtotal - promoCodeDiscount;

  const validityCheckPromoCode = async (applyCouponCode) => {
    try {
      const { data, success, message } = await getPromoCodeData(
        applyCouponCode.promoCode
      );
      if (data.error === 400) {
        toast.error(data?.message || "Promo code not valid!");
        return;
      }
      if (data.success) {
        setDiscountPromoCode(data.data);
        toast.success(`You have ${data.data}% discount.`);
      }
    } catch (error) {
      toast.error(error?.message || "Promo code not valid!");
    }
  };

  // Helper function for consistent calculation
  const calcTotal = (price, discount, multi = 1) => {
    const p = Number(price ?? 0);
    const d = Number(discount ?? 0);
    const m = Number(multi ?? 1);
    return {
      total: (p - p * d * 0.01) * m,
      discount: p * d * 0.01 * m,
    };
  };

  // Use our helper function
  const priceCalc = calcTotal(
    storageSize?.price,
    storageSize?.discount_percentage,
    termLength?.no_of_month
  );

  const handleSubmitPayment = async (data) => {
    const formData = new FormData();

    // Address information - use provided data if available or form input
    let deliveryAddress = address?.address;
    let name = address?.firstLastName;
    let phone = address?.phone;
    let email = address?.email;

    // Basic order details
    formData.append("storage_id", storageSize?.id);
    formData.append("order_id", Math.floor(Math.random() * 1000000));
    formData.append("term_length", termLength?.id);
    formData.append("delivery_type", pickupAddress?.method);
    formData.append("address", deliveryAddress || data?.enterAddress);
    formData.append("name", name || data?.fullName);
    formData.append("phone", phone || data?.phoneNumber);
    formData.append("email", email || data?.email);
    formData.append("currency", "usd");
    formData.append("status", "pending");
    if (!token) {
      formData.append("password", data?.password);
    }

    // Payment calculations
    const totalBeforePromo =
      priceCalc.total +
      pickupFeeAmount +
      warehouseFeeAmount +
      digitalInventoryCost;

    const promoDiscount = totalBeforePromo * (discountPromoCode / 100);
    const finalPaymentAmount = totalBeforePromo - promoDiscount;

    formData.append("amount", totalBeforePromo.toFixed(2));
    formData.append("final_amount", finalPaymentAmount.toFixed(2));
    formData.append("discount_amount", promoDiscount.toFixed(2));
    formData.append("Delivery_charge", pickupFeeAmount.toFixed(2));

    // Add digital inventory cost as a separate field
    formData.append("digital_inventory_cost", digitalInventoryCost.toFixed(2));
    formData.append(
      "digital_inventory_items",
      storageCollectionData?.storageSize?.itemCount || 0
    );

    // Dates
    formData.append("pickup_date", moment(date).format("YYYY-MM-DD"));
    formData.append("delivery_date", moment(date).format("YYYY-MM-DD"));
    formData.append("payment_method", methods);

    try {
      const res = await makePayment(formData).unwrap();
      const token = res?.token;
      if (token) {
        localStorage.setItem("clutterAdminToken", token);
        dispatch(storeAuthData({ token }));
      }

      // Redirect to the payment link for processing
      window.location.replace(res?.payment_link);
      console.log(res);
      if (res?.message) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <Helmet>
        <title>Storage Room - Cart</title>
      </Helmet>
      <Navbar />
      {/* checkout content */}
      <main className="container grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-[70px]">
        {/* aside */}
        <aside className="lg:col-span-5 p-4 md:py-8 lg:py-[60px]">
          <div className="flex items-center gap-4 mb-8 md:mb-12 lg:mb-[70px]">
            <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Smart Storage Summary
            </h1>
            <button
              onClick={() => {
                navigate(`/storage-collection?zip=${zipCode}`, {
                  replace: true,
                });
              }}
              className="text-primary font-semibold"
            >
              Edit
            </button>
          </div>

          <div className="space-y-8 md:space-y-10 lg:space-y-12">
            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    className="w-[50px] h-[55px]"
                    src={termLength?.img_url}
                    alt=""
                  />
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 font-bold text-base">
                    {termLength?.no_of_month}
                  </span>
                </div>

                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">{`${storageSize?.width}' x ${storageSize?.height}' Unit`}</h5>
                  <h3 className="font-bold">{storageSize?.title}</h3>
                  <p className="text-sm">{termLength?.title}</p>
                  <p className="text-xs">{termLength?.short_title}</p>
                </div>
              </div>
              <h5 className="font-semibold text-lg">
                ${priceCalc.total.toFixed(2)}
                <span className="pl-2 text-sm text-foreground/70">
                  (${storageSize?.price.toFixed(2)}/Mo)
                </span>
                <del className="block text-sm text-destructive">
                  - ${priceCalc?.discount.toFixed(2)} (
                  {storageSize?.discount_percentage}
                  %)
                </del>
              </h5>
            </div>

            {/* Digital Inventory Line Item (if selected) */}
            {digitalInventoryCost > 0 && (
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <PackageSearch size={53} className="text-gray-700" />{" "}
                      <div className="space-y-1">
                        <h5 className="font-semibold text-lg">
                          Digital Inventory
                        </h5>
                      </div>
                    </div>
                    <h5 className="font-semibold text-lg"></h5>
                    <p className="text-sm">
                      {storageCollectionData?.storageSize?.itemCount} items at
                      $0.50 each (one-time fee)
                    </p>
                  </div>
                </div>
                <h5 className="font-semibold text-lg ">
                  ${digitalInventoryCost.toFixed(2)}
                </h5>
              </div>
            )}

            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={movePackRate} alt="" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">Pickup Charge</h5>
                </div>
              </div>

              {pickupAddress?.method === "You will deliver" ? (
                <h5 className="font-semibold text-lg">$0.00</h5>
              ) : (
                <h5 className="font-semibold text-lg">
                  ${getPickupMethodData?.discount_charge.toFixed(2)}
                  <del className="block text-sm text-destructive">
                    - ${getPickupMethodData?.charge.toFixed(2)} (
                    {getPickupMethodData?.discount_percentage}%)
                  </del>
                </h5>
              )}
            </div>

            {/* Warehouse Fee Line Item */}
            {warehouseFeeAmount > 0 && (
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="space-y-1">
                    <h5 className="font-semibold text-lg">Warehouse Fee</h5>
                  </div>
                </div>
                <h5 className="font-semibold text-lg">
                  ${warehouseFeeAmount.toFixed(2)}
                </h5>
              </div>
            )}
          </div>

          <div className="bg-[#F4F4F4] p-4 md:p-6 lg:p-8 rounded-md mt-10 md:mt-14 lg:mt-20 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center font-semibold text-lg">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {/* Promo code discount if applied */}
            {discountPromoCode > 0 && (
              <div className="flex justify-between items-center font-semibold text-lg text-destructive">
                <span>Promo Discount ({discountPromoCode}%)</span>
                <span>-${promoCodeDiscount.toFixed(2)}</span>
              </div>
            )}

            {/* Final amount with all discounts applied */}
            <div className="flex justify-between items-center font-bold text-xl pt-2 border-t border-gray-300">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* promo code */}
          <form
            onSubmit={handleSubmitPromoCode(validityCheckPromoCode)}
            className="pt-6 md:pt-8 lg:pt-10 "
          >
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="promoCode">Promo Code</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="text"
                  id="promoCode"
                  {...registerPromoCode("promoCode", { required: true })}
                />
                <Button variant="outline">Apply</Button>
              </div>

              {promoCodeError.promoCode && (
                <p className="text-red-500 text-xs">Promo code required!</p>
              )}
            </div>
          </form>
        </aside>

        {/* article */}
        <article className="lg:col-span-7 bg-[#F2F9FF] p-4 md:p-8 lg:p-[60px] relative">
          <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
            Review booking details
          </h1>

          <form onSubmit={handleSubmit(handleSubmitPayment)}>
            <div className="rounded-md bg-white mt-4 md:mt-6 lg:mt-8">
              {pickupAddress?.method === "You will deliver" ? (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="text-lg font-semibold">
                    <h5>Contact</h5>
                    <div className="pt-6 md:pt-8 lg:pt-10 space-y-3 flex flex-col">
                      <label htmlFor="name" className="font-medium">
                        Full Name:
                      </label>
                      <Input
                        type="text"
                        id="name"
                        placeholder="Full Name..."
                        {...register("fullName", { required: true })}
                      />
                      {errors.fullName && (
                        <span className="text-xs font-bold text-red-500">
                          Full Name is Required!
                        </span>
                      )}

                      <label htmlFor="email" className="font-medium">
                        Email Address:
                      </label>
                      <Input
                        type="email"
                        id="email"
                        placeholder="Email Address..."
                        {...register("email", { required: true })}
                      />
                      {errors.email && (
                        <span className="text-xs font-bold text-red-500">
                          Email Address is Required!
                        </span>
                      )}

                      {!token && (
                        <>
                          <label htmlFor="password" className="font-medium">
                            Password:
                          </label>
                          <Input
                            type="password"
                            id="password"
                            placeholder="Create a password"
                            {...register("password", { required: true })}
                          />
                          {errors.password && (
                            <span className="text-xs font-bold text-red-500">
                              Password is Required!
                            </span>
                          )}
                        </>
                      )}

                      <label htmlFor="phoneNumber" className="font-medium">
                        Phone Number:
                      </label>
                      <Input
                        type="number"
                        id="phoneNumber"
                        placeholder="Phone Number..."
                        {...register("phoneNumber", { required: true })}
                      />
                      {errors.phoneNumber && (
                        <span className="text-xs font-bold text-red-500">
                          Phone Number is Required!
                        </span>
                      )}

                      <label htmlFor="address" className="font-medium">
                        Address:
                      </label>
                      <Input
                        type="text"
                        id="address"
                        placeholder="Enter Address..."
                        {...register("enterAddress", { required: true })}
                      />
                      {errors.enterAddress && (
                        <span className="text-xs font-bold text-red-500">
                          Address is Required!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                    <h5>Contact</h5>
                    <span
                      onClick={() => {
                        navigate(`/storage-collection?zip=${zipCode}`, {
                          replace: true,
                        });
                      }}
                      className="font-medium text-primary cursor-pointer"
                    >
                      Edit
                    </span>
                  </div>
                  <ul className="mt-2 flex flex-col space-y-2 text-muted-foreground text-sm">
                    <li className="flex flex-col gap-2">
                      <span className="font-medium">Name:</span>
                      {address?.firstLastName}
                    </li>
                    <li className="flex flex-col gap-2">
                      <span className="font-medium">Email:</span>
                      {address?.email}
                    </li>
                    <li className="flex flex-col gap-2">
                      {!token && (
                        <>
                          <label htmlFor="password" className="font-medium">
                            Password:
                          </label>
                          <Input
                            type="password"
                            id="password"
                            placeholder="Create a password"
                            {...register("password", { required: true })}
                          />
                          {errors.password && (
                            <span className="text-xs font-bold text-red-500">
                              Password is required!
                            </span>
                          )}
                        </>
                      )}
                    </li>
                    <li className="flex flex-col gap-2">
                      <span className="font-medium">Phone:</span>
                      {address?.phone}
                    </li>
                  </ul>
                </div>
              )}

              <div className="p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                  <h5>Pickup Address</h5>
                  <span
                    onClick={() => {
                      navigate(`/storage-collection?zip=${zipCode}`, {
                        replace: true,
                      });
                    }}
                    className="font-medium text-primary cursor-pointer"
                  >
                    Edit
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                  <li>{pickupAddress?.method}</li>
                </ul>
              </div>

              {/* Display Digital Inventory details if selected */}
              {digitalInventoryCost > 0 && (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                    <h5>Digital Inventory</h5>
                    <span
                      onClick={() => {
                        navigate(`/storage-collection?zip=${zipCode}`, {
                          replace: true,
                        });
                      }}
                      className="font-medium text-primary cursor-pointer"
                    >
                      Edit
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                    <li>
                      {storageCollectionData?.storageSize?.itemCount} items at
                      $0.50 each
                    </li>
                    <li>Total: ${digitalInventoryCost.toFixed(2)}</li>
                  </ul>
                </div>
              )}

              <div className="p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                  <h5>Pickup Date</h5>
                  <span
                    onClick={() => {
                      navigate(`/storage-collection?zip=${zipCode}`, {
                        replace: true,
                      });
                    }}
                    className="font-medium text-primary cursor-pointer"
                  >
                    Edit
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                  <li>{new Date(date).toDateString()}</li>
                </ul>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4 mt-10 md:mt-14 lg:mt-20">
              Stripe payment method
            </h1>
            <p className="flex items-center gap-2 lg:max-w-[450px]">
              You won't be charged now, but we require a payment method to hold
              your appointment.
            </p>

            <div className="pt-6 md:pt-8 lg:pt-10 space-y-6 md:space-y-8 lg:space-y-10">
              <div className="flex gap-3">
                <RadioGroup.Root
                  className="flex flex-col gap-2.5"
                  defaultValue={methods}
                  aria-label="View density"
                >
                  <div className="flex items-center">
                    <RadioGroup.Item
                      className="size-[25px] cursor-default rounded-full bg-white shadow-[0_2px_10px] shadow-blackA4 outline-none hover:bg-violet3 focus:shadow-[0_0_0_2px] focus:shadow-primary"
                      value="stripe"
                      id="r1"
                      onChange={(e) => setMethods(e.target.value)}
                    >
                      <RadioGroup.Indicator className="relative flex size-full items-center justify-center after:block after:size-[11px] after:rounded-full after:bg-primary" />
                    </RadioGroup.Item>
                    <label
                      className="pl-[15px] text-[15px] leading-none text-white"
                      htmlFor="r1"
                    >
                      <img src={stripe} alt="stripe" height={100} width={150} />
                    </label>
                  </div>
                </RadioGroup.Root>
              </div>

              <Button type="submit" className="w-full">
                {isLoading ? "Processing..." : "Make Payment"}
              </Button>
            </div>
          </form>
        </article>
      </main>
      <Footer />
    </>
  );
}

export default Cart;
