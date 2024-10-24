import { useState } from "react";
import CalendarYear from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./simple-calendar-year.css";

function SimpleCalendarYear() {
  // new date
  const [value, setValue] = useState(new Date());

  const onChange = (date) => {
    setValue(date);
  };

  return (
    <div className="md:col-span-2 bg-white rounded-md">
      {/* title */}
      <h3 className="px-4 md:px-5 lg:px-6 py-3 text-my-gray-900 font-semibold border-b border-neutral">
        Calendar
      </h3>

      {/* calendar */}
      <div className="text-sm text-my-gray-900 flex justify-between items-center gap-4 py-6 px-4 md:px-5 lg:px-6">
        <CalendarYear onChange={onChange} value={value} />
      </div>
    </div>
  );
}

export default SimpleCalendarYear;
