import appDevelopment from "@/assets/icons/app-development.png";
import stock from "@/assets/icons/stock.png";
import truck from "@/assets/icons/truck.png";
const storageDeliveryData = [
  {
    id: 1,
    img: stock,
    title:
      "We’ll safely and securely store your items in a temperature-controlled facility.",
  },
  {
    id: 2,
    img: truck,
    title:
      "We’ll safely and securely store your items in a temperature-controlled facility.",
  },
  {
    id: 3,
    img: appDevelopment,
    title:
      "We’ll safely and securely store your items in a temperature-controlled facility.",
  },
];

function StorageDelivery() {
  return (
    <section>
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {storageDeliveryData?.map((storageDelivery) => {
          return (
            <div
              key={storageDelivery.id}
              className="p-6 lg:p-9 rounded-md bg-white flex flex-col xl:flex-row text-center xl:text-left items-center gap-4 md:gap-5 lg:gap-6"
            >
              <img src={storageDelivery.img} alt={storageDelivery.title} />
              <p className="text-secondary-foreground mx-8 lg:mx-0">
                {storageDelivery.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StorageDelivery;
