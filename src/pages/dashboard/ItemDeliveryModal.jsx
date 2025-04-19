import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

function ItemDeliveryModal({ data, isOpen, setIsOpen }) {
  if (!data) return null;

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-secondary-foreground">
            Item Delivery Details
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Product Information */}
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

          {/* Delivery Details */}
          <div className="space-y-4">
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
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Close
            </Button>
            <Button>Schedule Delivery</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ItemDeliveryModal;
