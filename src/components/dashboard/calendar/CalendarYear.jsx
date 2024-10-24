import moment from "moment";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { navigate } from "react-big-calendar/lib/utils/constants";
function createCalendar(currentDate) {
  if (!currentDate) {
    currentDate = moment();
  } else {
    currentDate = moment(currentDate);
  }

  const first = currentDate.clone().startOf("month");
  const last = currentDate.clone().endOf("month");
  const weeksCount = Math.ceil((first.day() + last.date()) / 7);
  const calendar = Object.assign([], { currentDate, first, last });

  for (let weekNumber = 0; weekNumber < weeksCount; weekNumber++) {
    const week = [];
    calendar.push(week);
    calendar.year = currentDate.year();
    calendar.month = currentDate.month();

    for (let day = 7 * weekNumber; day < 7 * (weekNumber + 1); day++) {
      const date = currentDate.clone().set("date", day + 1 - first.day());
      date.calendar = calendar;
      week.push(date);
    }
  }

  return calendar;
}

// Functional component for rendering individual dates
function CalendarDate({ dateToRender, dateOfMonth, onClick }) {
  const today =
    dateToRender.format("YYYY-MM-DD") === moment().format("YYYY-MM-DD")
      ? "today"
      : "";

  if (dateToRender.month() < dateOfMonth.month()) {
    return (
      <button disabled={true} className="date prev-month">
        {dateToRender.date()}
      </button>
    );
  }

  if (dateToRender.month() > dateOfMonth.month()) {
    return (
      <button disabled={true} className="date next-month">
        {dateToRender.date()}
      </button>
    );
  }

  return (
    <button
      className={`date in-month ${today}`}
      onClick={() => onClick(dateToRender)}
    >
      {dateToRender.date()}
    </button>
  );
}

// prop validation
CalendarDate.propTypes = {
  dateToRender: PropTypes.object,
  dateOfMonth: PropTypes.object,
  onClick: PropTypes.func,
};

function CalendarMain({ date }) {
  const [calendar, setCalendar] = useState(undefined);

  useEffect(() => {
    setCalendar(createCalendar(date));
  }, [date]);

  if (!calendar) {
    return null;
  }

  return (
    <div className="month">
      <div className="month-name">{calendar.currentDate.format("MMMM")}</div>
      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day, index) => (
        <span key={index} className="day">
          {day}
        </span>
      ))}
      {calendar.map((week, index) => (
        <div key={index}>
          {week.map((date) => (
            <CalendarDate
              key={date.date()}
              dateToRender={date}
              dateOfMonth={calendar.currentDate}
              onClick={(date) =>
                alert(`Will go to daily-view of ${date.format("YYYY-MM-DD")}`)
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}
// prop validation
CalendarMain.propTypes = {
  date: PropTypes.instanceOf(moment),
};
// Functional component for Year
function CalendarYear({ date }) {
  // const range = Year.range(date);
  const months = [];
  const firstMonth = moment(date).startOf("year");

  for (let i = 0; i < 12; i++) {
    months.push(
      <CalendarMain key={i + 1} date={moment(firstMonth).add(i, "months")} />
    );
  }

  return <div className="year">{months.map((month) => month)}</div>;
}
// prop validation
CalendarYear.propTypes = {
  date: PropTypes.instanceOf(Date),
};
CalendarYear.range = (date) => {
  return [moment(date).startOf("year")];
};

CalendarYear.navigate = (date, action) => {
  switch (action) {
    case navigate.PREVIOUS:
      return moment(date).subtract(1, "year").toDate();

    case navigate.NEXT:
      return moment(date).add(1, "year").toDate();

    default:
      return date;
  }
};

CalendarYear.title = (date, { localizer }) =>
  localizer.format(date, "yearHeaderFormat");

export default CalendarYear;
