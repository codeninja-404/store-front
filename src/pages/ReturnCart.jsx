import movePackRate from "@/assets/icons/cargo.png";
import stripe from "@/assets/icons/payment/stripe.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePayMutation } from "@/services/api/pages/dasrboard/returnSlice";
import {
  useGetPicupDeliveryInformationQuery,
  useLazyGetPromoCodeQuery,
} from "@/services/api/pages/storage/storagesSlice";
import { storeAuthData } from "@/services/feature/authSlice";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import * as RadioGroup from "@radix-ui/react-radio-group";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

function ReturnCart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [methods, setMethods] = useState("stripe");
  const [scheduleModal, setScheduleModal] = useState(false);
  const [discountPromoCode, setDiscountPromoCode] = useState(0);
  const [makePayment, { isLoading }] = usePayMutation();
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
    return <Navigate to="/dashboard" replace={true} />;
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
  const token = localStorage.getItem("clutterAdminToken");

  // Extract data from storageCollectionData
  const isFullReturn = storageCollectionData?.isFullReturn;
  const itemData = storageCollectionData?.itemData;
  const date = storageCollectionData?.selectDate;
  const address = storageCollectionData?.address;
  const phone = storageCollectionData?.phone;
  const pickupAddress = storageCollectionData?.deliveryMethod;
  const deliveryCharge = parseFloat(
    storageCollectionData?.deliveryCharge || 50
  );
  const currency = storageCollectionData?.currency || "USD";

  // Calculate subtotal (only delivery charge)
  const subtotal = deliveryCharge;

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

  const handleSubmitPayment = async (data) => {
    const formData = new FormData();

    // Basic order details
    formData.append("order_id", Math.floor(Math.random() * 1000000));
    formData.append("delivery_type", pickupAddress?.method);
    formData.append("currency", currency);
    formData.append("status", "pending");
    formData.append("address", address);
    formData.append("phone", phone);
    formData.append("is_full_return", isFullReturn ? "1" : "0");

    // Include item details for single returns
    if (!isFullReturn && itemData) {
      formData.append("item_id", itemData.id);
      formData.append("quantity", itemData.quantity);
    }

    // Payment calculations
    const totalBeforePromo = deliveryCharge;
    const promoDiscount = totalBeforePromo * (discountPromoCode / 100);
    const finalPaymentAmount = totalBeforePromo - promoDiscount;

    formData.append("amount", totalBeforePromo.toFixed(2));
    formData.append("final_amount", finalPaymentAmount.toFixed(2));
    formData.append("discount_amount", promoDiscount.toFixed(2));
    formData.append("Delivery_charge", deliveryCharge.toFixed(2));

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
        <title>Storage Room - Return Cart</title>
      </Helmet>
      <Navbar />
      {/* checkout content */}
      <main className="container grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-[70px]">
        {/* aside */}
        <aside className="lg:col-span-5 p-4 md:py-8 lg:py-[60px]">
          <div className="flex items-center gap-4 mb-8 md:mb-12 lg:mb-[70px]">
            <h1 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              {isFullReturn ? "Full Return Summary" : "Item Return Summary"}
            </h1>
            <button
              onClick={() => {
                navigate("/dashboard", { replace: true });
              }}
              className="text-primary font-semibold"
            >
              Edit
            </button>
          </div>

          <div className="space-y-8 md:space-y-10 lg:space-y-12">
            {/* Item Details for Single Return */}
            {!isFullReturn && itemData && (
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
                    <img
                      src={itemData.img_url}
                      alt={itemData.product_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-semibold text-lg">
                      {itemData.product_name}
                    </h5>
                    <p className="text-sm">
                      {itemData.category} • {itemData.condition}
                    </p>
                    <p className="text-sm">Quantity: {itemData.quantity}</p>
                  </div>
                </div>
                <h5 className="font-semibold text-lg">$0.00</h5>
              </div>
            )}

            {/* Full Return Summary */}
            {isFullReturn && (
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="space-y-1">
                    <h5 className="font-semibold text-lg">Full Return</h5>
                    <p className="text-sm">All stored items</p>
                  </div>
                </div>
                <h5 className="font-semibold text-lg">$0.00</h5>
              </div>
            )}

            {/* Delivery Charge */}
            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img src={movePackRate} alt="" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-lg">Delivery Charge</h5>
                </div>
              </div>
              <h5 className="font-semibold text-lg">
                ${deliveryCharge.toFixed(2)}
              </h5>
            </div>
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
              <div className="flex flex-col items-end gap-y-1">
                <span>${finalTotal.toFixed(2)}</span>
                <span className="text-xs text-foreground/70">({currency})</span>
              </div>
            </div>
          </div>

          {/* promo code */}
          <form
            onSubmit={handleSubmitPromoCode(validityCheckPromoCode)}
            className="pt-6 md:pt-8 lg:pt-10"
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
          <h1 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
            Review return details
          </h1>

          <form onSubmit={handleSubmit(handleSubmitPayment)}>
            <div className="rounded-md bg-white mt-4 md:mt-6 lg:mt-8">
              {/* Delivery Address */}
              <div className="p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                  <h5>Delivery Address</h5>
                  <span
                    onClick={() => {
                      navigate("/dashboard", { replace: true });
                    }}
                    className="font-medium text-primary cursor-pointer"
                  >
                    Edit
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                  <li>{address}</li>
                  <li>{phone}</li>
                </ul>
              </div>

              {/* Item Details for Single Return */}
              {!isFullReturn && itemData && (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                    <h5>Item Details</h5>
                    <span
                      onClick={() => {
                        navigate("/dashboard", { replace: true });
                      }}
                      className="font-medium text-primary cursor-pointer"
                    >
                      Edit
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                    <li>Product: {itemData.product_name}</li>
                    <li>Category: {itemData.category}</li>
                    <li>Condition: {itemData.condition}</li>
                    <li>Quantity: {itemData.quantity}</li>
                    <li>Estimated Value: ${itemData.estimate_value}</li>
                  </ul>
                </div>
              )}

              {/* Full Return Details */}
              {isFullReturn && (
                <div className="p-4 md:p-6 lg:p-8">
                  <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                    <h5>Return Details</h5>
                    <span
                      onClick={() => {
                        navigate("/dashboard", { replace: true });
                      }}
                      className="font-medium text-primary cursor-pointer"
                    >
                      Edit
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
                    <li>All stored items</li>
                  </ul>
                </div>
              )}

              {/* Delivery Date */}
              <div className="p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-4 justify-between text-lg font-semibold">
                  <h5>Delivery Date</h5>
                  <span
                    onClick={() => {
                      navigate("/dashboard", { replace: true });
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

export default ReturnCart;
