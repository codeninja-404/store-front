import movePackRate from "@/assets/icons/cargo.png";
import delivery from "@/assets/icons/delivery.png";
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
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import * as RadioGroup from "@radix-ui/react-radio-group";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Navigate, useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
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

  const zipCode = storageCollectionData?.zipCode;
  const storageSize = storageCollectionData?.storageSize?.size;
  const termLength = storageCollectionData?.termLength?.termLength;
  const date = storageCollectionData?.selectDate;
  const address = storageCollectionData?.enterAddress?.data;
  const pickupAddress = storageCollectionData?.deliveryMethod;
  const warehouseFee = storageCollectionData?.wareHouseFee;

  let totalPrice =
    parseInt(storageSize?.price || 0) +
    parseInt(getWarehouseFeeData?.discount_fee || 0) +
    parseInt(getPickupMethodData?.discount_charge || 0);

  const validityCheckPromoCode = async (applyCouponCode) => {
    // console.log(applyCouponCode);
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
        toast.success(`You have ${data.data} % discount.`);
      }
    } catch (error) {
      toast.error(error?.message || "Promo code not valid!");
    }
  };

  // payment data send to formdata
  const storageId = storageSize?.id;
  const termLengthId = termLength?.id;
  const deliveryType = pickupAddress?.method;
  const amount = pickupAddress?.price || 0;
  const finalAmount = totalPrice;
  const discountAmount = 0;
  const deliveryCharge = 0;

  const calcTotal = (price, discount, multi = 1) => {
    const p = Number(price ?? 0);
    const d = Number(discount ?? 0);
    const m = Number(multi ?? 0);
    return {
      total: (p - p * d * 0.01) * m,
      discount: price * discount * 0.01 * m,
    };
  };

  const priceCalc = calcTotal(
    storageCollectionData?.storageSize?.size?.price,
    storageCollectionData?.storageSize?.size?.discount_percentage,
    storageCollectionData?.termLength?.termLength?.no_of_month
  );

  // address
  let deliveryAddress = address?.address;
  let name = address?.firstLastName;
  let phone = address?.phone;
  let email = address?.email;

  const handleSubmitPayment = async (data) => {
    const formData = new FormData();

    formData.append("storage_id", storageId);
    formData.append("order_id", Math.floor(Math.random() * 1000000));
    formData.append("term_length", termLengthId);
    formData.append("delivery_type", deliveryType);
    formData.append("address", deliveryAddress || data?.enterAddress);
    formData.append("name", name || data?.fullName);
    formData.append("phone", phone || data?.phoneNumber);
    formData.append("email", email || data?.email);
    formData.append("currency", "usd");
    formData.append("status", "pending");
    // formData.append("amount", parseInt(storageSize?.price || finalAmount));
    formData.append(
      "amount",
      pickupAddress?.method === "You will deliver"
        ? priceCalc.total +
            Number(0) +
            Number(getWarehouseFeeData?.discount_fee ?? 0)
        : priceCalc.total +
            Number(getPickupMethodData?.discount_charge ?? 0) +
            Number(getWarehouseFeeData?.discount_fee ?? 0)
    );
    formData.append(
      "final_amount",
      pickupAddress?.method === "You will deliver"
        ? parseInt(
            (priceCalc.total +
              Number(0) +
              Number(getWarehouseFeeData?.discount_fee ?? 0)) *
              (1 - discountPromoCode / 100)
          )
        : parseInt(
            (priceCalc.total +
              Number(getPickupMethodData?.discount_charge ?? 0) +
              Number(getWarehouseFeeData?.discount_fee ?? 0)) *
              (1 - discountPromoCode / 100)
          )
    );
    formData.append(
      "discount_amount",
      pickupAddress?.method === "You will deliver"
        ? (priceCalc.total +
            Number(0) +
            Number(getWarehouseFeeData?.discount_fee ?? 0)) *
            (discountPromoCode / 100)
        : (priceCalc.total +
            Number(getPickupMethodData?.discount_charge ?? 0) +
            Number(getWarehouseFeeData?.discount_fee ?? 0)) *
            (discountPromoCode / 100)
    );
    formData.append(
      "Delivery_charge",
      pickupAddress?.method === "You will deliver"
        ? 0
        : getPickupMethodData?.discount_charge
    );
    formData.append("pickup_date", moment(date).format("YYYY-MM-DD"));
    formData.append("delivery_date", moment(date).format("YYYY-MM-DD"));
    formData.append("payment_method", methods);

    try {
      const res = await makePayment(formData).unwrap();

      // Redirect to the payment link for processing
      window.location.replace(res?.payment_link);

      if (res?.message) {
        navigate("/login");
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
                  <p className="text-sm">{termLength?.title} </p>
                  <p className="text-xs">{termLength?.short_title} </p>
                  {/* <button className="text-sm font-medium text-primary flex items-center gap-1">
                    Show More
                    <ChevronDown size={16} />
                  </button> */}
                </div>
              </div>
              <h5 className="font-semibold text-lg">
                ${priceCalc.total}
                <span className="pl-2 text-sm text-foreground/70">
                  (${storageSize?.price}/Mo){" "}
                </span>
                <del className="block text-sm text-destructive">
                  - ${priceCalc?.discount} (
                  {
                    storageCollectionData?.storageSize?.size
                      ?.discount_percentage
                  }
                  %)
                </del>
              </h5>
            </div>
            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={delivery} alt="" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">Warehouse Fee</h5>
                  {/* <button className="text-sm font-medium text-primary flex items-center gap-1">
                    Show More
                    <ChevronDown size={16} />
                  </button> */}
                </div>
              </div>
              <h5 className="font-semibold text-lg">
                ${getWarehouseFeeData?.discount_fee}
                <del className="block text-sm text-destructive">
                  - ${getWarehouseFeeData?.fee} (
                  {getWarehouseFeeData?.discount_percentage}
                  %)
                </del>
              </h5>
            </div>

            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={movePackRate} alt="" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">Pickup charge</h5>
                  {/* <p className="text-sm">Total calculated at appointment end</p> */}
                </div>
              </div>

              {pickupAddress?.method === "You will deliver" ? (
                <h5 className="font-semibold text-lg">$0</h5>
              ) : (
                <h5 className="font-semibold text-lg">
                  ${getPickupMethodData?.discount_charge}
                  <del className="block text-sm text-destructive">
                    - ${getPickupMethodData?.charge} (
                    {getPickupMethodData?.discount_percentage}
                    %)
                  </del>
                </h5>
              )}

              {/* <h5 className="font-semibold text-lg">
                ${getPickupMethodData?.discount_charge || 0}
                <del className="block text-sm text-destructive">
                  - $
                  {Number(getPickupMethodData?.charge ?? 0) -
                    Number(getPickupMethodData?.charge ?? 0) *
                      Number(getPickupMethodData?.discount_percentage ?? 0) *
                      0.01}
                  %
                </del>
              </h5> */}
            </div>

            {/* <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={gasFee} alt="" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">Gas Fee</h5>
                </div>
              </div>
              <h5 className="font-semibold text-lg">$9</h5>
            </div> */}
          </div>

          <div className="bg-[#F4F4F4] p-4 md:p-6 lg:p-8 rounded-md mt-10 md:mt-14 lg:mt-20 space-y-4">
            {pickupAddress?.method === "You will deliver" ? (
              <div className="flex justify-between items-center font-semibold text-lg">
                <span>Total</span>
                <span>
                  $
                  {priceCalc.total +
                    Number(0) +
                    Number(getWarehouseFeeData?.discount_fee ?? 0)}
                </span>
              </div>
            ) : (
              <div className="flex justify-between items-center font-semibold text-lg">
                <span>Total</span>
                <span>
                  $
                  {priceCalc.total +
                    Number(getPickupMethodData?.discount_charge ?? 0) +
                    Number(getWarehouseFeeData?.discount_fee ?? 0)}
                </span>
              </div>
            )}

            {pickupAddress?.method === "You will deliver"
              ? discountPromoCode !== 0 && (
                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Discounted Price</span>
                    <span>
                      $
                      {(priceCalc.total +
                        Number(0) +
                        Number(getWarehouseFeeData?.discount_fee ?? 0)) *
                        (discountPromoCode / 100)}
                    </span>
                  </div>
                )
              : discountPromoCode !== 0 && (
                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Discounted Price</span>
                    <span>
                      $
                      {(priceCalc.total +
                        Number(getPickupMethodData?.discount_charge ?? 0) +
                        Number(getWarehouseFeeData?.discount_fee ?? 0)) *
                        (discountPromoCode / 100)}
                    </span>
                  </div>
                )}

            {pickupAddress?.method === "You will deliver"
              ? discountPromoCode !== 0 && (
                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Final Amount</span>
                    <span>
                      $
                      {(priceCalc.total +
                        Number(0) +
                        Number(getWarehouseFeeData?.discount_fee ?? 0)) *
                        (1 - discountPromoCode / 100)}
                    </span>
                  </div>
                )
              : discountPromoCode !== 0 && (
                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Final Amount</span>
                    <span>
                      $
                      {(priceCalc.total +
                        Number(getPickupMethodData?.discount_charge ?? 0) +
                        Number(getWarehouseFeeData?.discount_fee ?? 0)) *
                        (1 - discountPromoCode / 100)}
                    </span>
                  </div>
                )}

            {/* <div className="flex justify-between items-center font-semibold text-lg">
              <span>Due</span>
              <span>$203</span>
            </div>
            <h3 className="text-primary text-lg font-semibold">
              When will I be charged?
            </h3>
            <h3 className="text-primary text-lg font-semibold">
              What does the final delivery cost?
            </h3> */}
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
          {/* <p className="flex items-center gap-2">
            Free cancellation before Oct 21.{" "}
            <Link to="/" className="text-primary font-medium underline">
              Cancellation policy
            </Link>
          </p> */}

          <form onSubmit={handleSubmit(handleSubmitPayment)}>
            <div className="rounded-md bg-white mt-4 md:mt-6 lg:mt-8">
              {pickupAddress?.method === "You will deliver" ? (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="text-lg font-semibold">
                    <h5>Contact</h5>
                    <div
                      // onSubmit={handleSubmit(handleGetAddress)}
                      className="pt-6 md:pt-8 lg:pt-10 space-y-3"
                    >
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
                      <Input
                        type="email"
                        id="email"
                        placeholder="Email Address..."
                        {...register("email", { required: true })}
                      />
                      {errors.email && (
                        <span className="text-xs font-bold text-red-500">
                          Email is Required!
                        </span>
                      )}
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
                  <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                    <li>{address?.firstLastName}</li>
                    <li>{address?.email}</li>
                    <li>{address?.phone}</li>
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
              <div className="p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                  <h5>Delivery Date</h5>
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
                  {/* <li>7:00 AM - 3:00 PM</li> */}
                </ul>
              </div>
            </div>

            <h1 className=" text-2xl md:text-3xl font-bold text-secondary-foreground mb-4 mt-10 md:mt-14 lg:mt-20">
              Stripe payment method
            </h1>
            <p className="flex items-center gap-2 lg:max-w-[450px]">
              You won’t be charged now, but we require a payment method to hold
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
                  {/* <div className="flex items-center">
                    <RadioGroup.Item
                      className="size-[25px] cursor-default rounded-full bg-white shadow-[0_2px_10px] shadow-blackA4 outline-none hover:bg-violet3 focus:shadow-[0_0_0_2px] focus:shadow-primary"
                      value="paypal"
                      id="r2"
                      onChange={(e) => setMethods(e.target.value)}
                    >
                      <RadioGroup.Indicator className="relative flex size-full items-center justify-center after:block after:size-[11px] after:rounded-full after:bg-primary" />
                    </RadioGroup.Item>
                    <label
                      className="pl-[15px] text-[15px] leading-none text-white"
                      htmlFor="r2"
                    >
                      <PaypalIcon />
                    </label>
                  </div> */}
                </RadioGroup.Root>
              </div>

              <Button type="submit" className="w-full">
                {isLoading ? "Processing..." : "Make Payment"}
              </Button>
            </div>
          </form>

          {/* schedule a call back */}
          {/* <div>
            {scheduleModal && (
              <div
                ref={scheduleModalRef}
                className={`absolute right-0 bottom-[120px] z-50 bg-white rounded-md p-5 w-[400px] shadow-custom my-transition ${
                  scheduleModal ? "opacity-100" : "opacity-0"
                }`}
              >
                <h2 className="font-poppins text-2xl font-semibold text-center">
                  Schedule a call back
                </h2>
                <Separator />
                <Button
                  variant="outline"
                  className="rounded-md uppercase flex justify-center items-center mx-auto my-4"
                >
                  Call me now
                </Button>

                <div className="flex justify-center flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    2:00 AM - 2:30 AM
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    2:30 AM - 3:00 AM
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    3:00 AM - 3:30 AM
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    4:00 AM - 4:30 AM
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    4:30 AM - 5:00 AM
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md uppercase flex justify-center items-center   hover:bg-primary/50 "
                  >
                    5:30 AM - 5:30 AM
                  </Button>
                </div>

                <form className="pt-6 md:pt-8 lg:pt-10 space-y-3">
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="text">Full Name</Label>
                    <Input type="text" id="fullName" />
                  </div>

                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input type="number" id="phoneNumber" />
                  </div>

                  <Button className="w-full">Confirm</Button>
                </form>
              </div>
            )}
          </div> */}

          {/* <div className="ml-auto flex justify-end mt-8">
            <Button
              onClick={() => {
                setScheduleModal(true);
              }}
              variant="outline"
              className="rounded-full"
            >
              <Phone /> Talk with an expert
            </Button>
          </div> */}
        </article>
      </main>
      <Footer />
    </>
  );
}

export default Cart;
