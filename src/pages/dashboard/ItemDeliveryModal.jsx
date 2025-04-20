import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ItemDeliveryModal({
  data,
  isOpen,
  setIsOpen,
  onConfirm,
  isFullReturn,
  selectedDate,
}) {
  const [currency, setCurrency] = useState("USD");
  const [deliveryDate, setDeliveryDate] = useState(
    selectedDate ? new Date(selectedDate).toISOString().split("T")[0] : ""
  );
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!currency || !deliveryDate || !address || !phone) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      const deliveryCharge = 50;
      const totalAmount = deliveryCharge;

      // Store data for ReturnCart page
      const cartData = {
        selectDate: deliveryDate,
        deliveryMethod: { method: "Clutter will pickup" },
        amount: totalAmount.toFixed(2),
        currency: currency,
        deliveryCharge: deliveryCharge.toFixed(2),
        isFullReturn: isFullReturn,
        itemData: isFullReturn ? null : data,
        address: address,
        phone: phone,
      };
      sessionStorage.setItem("storageCollectionData", JSON.stringify(cartData));

      // Notify parent component
      onConfirm({
        currency,
        amount: totalAmount.toFixed(2),
        delivery_date: deliveryDate,
        isFullReturn,
        itemData: isFullReturn ? null : data,
        address,
        phone,
      });

      // Redirect to ReturnCart page
      navigate("/return-cart");

      setIsOpen(false);
    } catch (error) {
      console.error("Error processing delivery details:", error);
      toast.error("Failed to process delivery details");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-secondary-foreground">
            {isFullReturn
              ? "Delivery Details for All Items"
              : "Delivery Details for Single Item"}
          </DialogTitle>
        </DialogHeader>
        <div className="max-h-[75vh] overflow-y-auto px-2">
          <div className="grid gap-6 py-4">
            {/* Item Information (for single item) */}
            {!isFullReturn && data && (
              <div className="flex items-center gap-4 border-b pb-4">
                <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
                  <img
                    src={data.img_url}
                    alt={data.product_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg">{data.product_name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {data.category} • {data.condition}
                  </p>
                  <p className="text-sm font-semibold">
                    Estimated Value: ${data.estimate_value}
                  </p>
                </div>
              </div>
            )}

            {/* Full Return Summary */}
            {isFullReturn && (
              <div className="border-b pb-4">
                <h3 className="font-bold text-lg">Full Return</h3>
                <p className="text-sm text-muted-foreground">
                  All stored items will be delivered to you.
                </p>
              </div>
            )}

            {/* Delivery Details */}
            <div className="space-y-4">
              {/* Currency */}
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger id="currency">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Delivery Date */}
              <div>
                <Label htmlFor="deliveryDate">Delivery Date</Label>
                <Input
                  id="deliveryDate"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              {/* Address */}
              <div>
                <Label htmlFor="address">Delivery Address</Label>
                <Input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter delivery address"
                />
              </div>

              {/* Phone */}
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                />
              </div>

              {/* Item Details (for single item) */}
              {!isFullReturn && data && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input id="quantity" value={data.quantity} readOnly />
                    </div>
                    <div>
                      <Label htmlFor="storedSince">Stored Since</Label>
                      <Input
                        id="storedSince"
                        value={new Date(data.stored_since).toLocaleDateString()}
                        readOnly
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="location">Storage Location</Label>
                    <Input id="location" value={data.location} readOnly />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <div
                      id="description"
                      className="p-2 border rounded-md text-sm min-h-[80px] bg-gray-50"
                      dangerouslySetInnerHTML={{ __html: data.description }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
          <Button onClick={handleSubmit}>Submit Delivery Details</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ItemDeliveryModal;
