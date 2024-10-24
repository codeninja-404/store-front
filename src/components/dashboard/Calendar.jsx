import { ChevronLeft, ChevronRight } from "lucide-react";
import moment from "moment";
import PropTypes from "prop-types";
import { useState } from "react";
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { useGetBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";
// import "./calendar/calendar-year.css";
import "./calendar/calendar.css";
// import CalendarYear from "./calendar/CalendarYear";

// localizer for moment
const localizer = momentLocalizer(moment);

// custom toolbar created
const CustomToolbar = ({
  label,
  onNavigate,
  onView,
  selectedOption,
  setSelectedOption,
  currentView,
}) => {
  const goToBack = () => {
    onNavigate("PREV");
  };

  const goToNext = () => {
    onNavigate("NEXT");
  };

  const handleViewChange = (e) => {
    const newView = e.target.value;
    if (newView === "today") {
      onNavigate("TODAY");
      setSelectedOption("today");
      onView("week");
    } else {
      setSelectedOption(newView);
      onView(newView);
    }
  };

  // Proper label formatting for the year view
  // const displayLabel = currentView === "year" ? label.slice(0, 4) : label;

  return (
    <div className="rbc-toolbar flex justify-between items-center">
      <div className="rbc-btn-group !flex !items-center !gap-2 !text-lg">
        <button
          onClick={goToBack}
          className="!flex !justify-center !items-center !p-4 !bg-my-primary-50 !rounded-full !my-transition hover:!bg-my-primary-500 !border-none group"
        >
          <ChevronLeft className="text-my-primary-500 text-lg group-hover:text-white my-transition" />
        </button>

        <button
          onClick={goToNext}
          className="!flex !justify-center !items-center !p-4 !bg-my-primary-50 !rounded-full !my-transition hover:!bg-my-primary-500 !border-none group"
        >
          <ChevronRight className="text-my-primary-500 text-lg group-hover:text-white my-transition" />
        </button>
      </div>

      {/* Here, we are properly formatting the label */}
      {/* <span className="rbc-toolbar-label">{displayLabel}</span> */}

      <div className="rbc-view-selector">
        <select
          onChange={handleViewChange}
          value={selectedOption}
          className="px-4 py-2 rounded-md border border-neutral"
        >
          <option value="today">Today</option>
          {/* <option value="year">Year</option> */}
          <option value="month">Month</option>
          <option value="week">Week</option>
        </select>
      </div>
    </div>
  );
};

// Update PropTypes to include currentView
CustomToolbar.propTypes = {
  label: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  selectedOption: PropTypes.string.isRequired,
  setSelectedOption: PropTypes.func.isRequired,
  currentView: PropTypes.string.isRequired, // Add this
};

// calendar component
// calendar component
function Calendar() {
  // current view of the calendar
  const [currentView, setCurrentView] = useState("week");

  // select option
  const [selectedOption, setSelectedOption] = useState("week");

  // handle view change
  const handleViewChange = (newView) => {
    setCurrentView(newView);
  };

  // custom style for events
  const eventPropGetter = (event) => {
    const backgroundColor = event.color || "#3182ce"; // Default color
    return {
      style: {
        backgroundColor,
        color: "white",
        borderRadius: "5px",
        border: "none",
        padding: "5px",
      },
    };
  };

  const { data: pendingOrdersData = [] } = useGetBookingsQuery({
    delivery_type: "",
    status: "pending",
  });

  const events = pendingOrdersData?.map((booking) => {
    console.log(booking); // Log each booking to check if these fields exist
    return {
      title: booking?.title
        ? `${booking.title} - $${booking.final_amount}`
        : `No Title - ${booking.name || booking.email}`, // Add name or email to title
      start: new Date(booking?.delivery_date),
      end: new Date(booking?.pickup_date),
      color: "#00B5DD",
      name: booking?.name || "No Name", // Default if undefined
      email: booking?.email || "No Email", // Default if undefined
      payment_method: booking?.payment_method || "No Payment Method", // Default if undefined
    };
  });

  // const Event = ({ event }) => (
  //   <span>
  //     <strong>{event.title}</strong>
  //     <br />
  //     {event.name && <span>Name: {event.name}</span>}
  //     <br />
  //     {event.email && <span>Email: {event.email}</span>}
  //     <br />
  //     {event.payment_method && <span>Payment: {event.payment_method}</span>}
  //   </span>
  // );

  return (
    <div className="lg:col-span-2 rounded-lg border border-gray-200 shadow-md bg-white px-4 pt-2 pb-4">
      <div>
        <BigCalendar
          localizer={localizer}
          startAccessor="start"
          endAccessor="end"
          selectable
          events={events} // Use mapped events
          view={currentView}
          onView={handleViewChange}
          onNavigate={(action) => {
            if (action === "TODAY") {
              setCurrentView("week");
              setSelectedOption("today");
            }
          }}
          eventPropGetter={eventPropGetter}
          components={{
            toolbar: (props) => (
              <CustomToolbar
                {...props}
                currentView={currentView} // Pass currentView here
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
              />
            ),
            // event: Event,
          }}
          views={{
            month: true,
            week: true,
            day: true,
            // year: CalendarYear,
          }}
        />
      </div>
    </div>
  );
}

export default Calendar;
