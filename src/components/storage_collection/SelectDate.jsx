import selectDateImg from "@/assets/pick-men.png";
import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useNavigate } from "react-router-dom";
import "./calendar.css";
import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
// import { isSameDay } from "date-fns";

function SelectDate({ onComplete, initialData, stepData }) {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(
    initialData.date || new Date()
  );

  const { data: holidays, isLoading: holidayLoading } = useGetHolidaysQuery();

  const parsedHolidays = holidays?.map((h) => new Date(h.date));
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function isSameDay(d1, d2) {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  // Handle the date change and update the state
  const handleDateChange = (date) => {
    setSelectedDate(date);

    // Update stepData with the selected date
    const updatedStepData = { ...stepData, selectDate: date };

    // Call the onComplete handler to mark the step as complete
    onComplete({ date });

    // Save updated stepData to sessionStorage
    sessionStorage.removeItem("storageCollectionData");
    sessionStorage.setItem(
      "storageCollectionData",
      JSON.stringify(updatedStepData)
    );

    // Navigate to the Cart page and pass the updated stepData
    navigate("/cart");
  };

  console.log(stepData.deliveryMethod.method === "You will deliver");

  if (holidayLoading) {
    return "Loading...";
  }

  return (
    <section>
      <div className="max-w-[726px]">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] lg:leading-[68px] mb-4 md:mb-5">
          {stepData.deliveryMethod.method === "You will deliver"
            ? "Schedule a Time to Drop-off Your Items"
            : "When do you want us to pick up your items?"}
        </h1>
        <p>
          Availability fills up fast; secure your spot now. You can reschedule
          or cancel for free up to 48 hours before your appointment.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 md:gap-8 items-center justify-center mt-8 md:mt-10 lg:mt-14">
        <div className="xl:col-span-7">
          <Calendar
            onChange={handleDateChange}
            value={selectedDate}
            className="!w-full lg:min-h-[400px] !border-0 rounded-md bg-white py-5"
            prev2Label={null}
            next2Label={null}
            tileDisabled={({ date }) =>
              date < today ||
              parsedHolidays.some((holiday) => isSameDay(date, holiday))
            }
            tileClassName={({ date }) => {
              if (parsedHolidays.some((holiday) => isSameDay(date, holiday))) {
                return "!bg-red-100 !text-red-600 hover:!bg-red-200 !cursor-not-allowed";
              }
              return null;
            }}
          />
        </div>

        {/* image */}
        <img
          className="xl:col-span-5 hidden lg:inline-block lg:mx-auto"
          src={selectDateImg}
          alt="Select date"
        />
      </div>
    </section>
  );
}

export default SelectDate;
