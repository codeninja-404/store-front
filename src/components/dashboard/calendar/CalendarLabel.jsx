import { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { IoMdArrowForward } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { MdAdd } from "react-icons/md";
// label data
const labelData = [
  {
    title: "Project",
    circleColor: "#FF9904",
    bgColor: "#FFF2E0",
  },
  {
    title: "To-do List",
    circleColor: "#0C8C4E",
    bgColor: "#E2F1EA",
  },
  {
    title: "Personal To-do",
    circleColor: "#793200",
    bgColor: "#EFE6E0",
  },
  {
    title: "Office Work",
    circleColor: "#00B5DD",
    bgColor: "#E0F6FB",
  },
  {
    title: "Urgents",
    circleColor: "#D50000",
    bgColor: "#FAE0E0",
  },
];

function CalendarLabel() {
  // event show hide
  const [showLabelForm, setShowLabelForm] = useState(false);

  const handleModalClick = (e) => {
    e.stopPropagation();
  };
  // handle new event form submission
  const handleLabelSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  return (
    <>
      {/* event form */}
      {showLabelForm && (
        <div
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full bg-[#4D4D4D]/80 min-h-screen flex justify-center items-center !mt-0"
          onClick={() => setShowLabelForm(false)} // Close on background click
        >
          <div
            className="bg-white rounded-md w-[600px] relative"
            onClick={handleModalClick} // Prevent closing on internal click
          >
            {/* title */}
            <p className="px-4 md:px-5 lg:px-6 py-4 text-my-gray-900 font-medium border-b border-neutral">
              Create New Label
            </p>

            {/* form */}
            <form
              onSubmit={handleLabelSubmit}
              className="w-full p-4 md:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {/* More form fields */}
              <div className="flex flex-col gap-2">
                <label htmlFor="label">Label</label>
                <select
                  name="label"
                  id="label"
                  className="outline-none p-[10px] rounded-md text-[#959FA3] text-sm ring-1 ring-[#959FA3] w-full"
                >
                  <option value="red">Red</option>
                  <option value="blue">Blue</option>
                </select>
              </div>
              {/* Form fields */}
              <div className="lg:col-span-3 flex flex-col gap-2">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="Add label title"
                  className="outline-none p-[10px] rounded-md text-[#959FA3] text-sm ring-1 ring-[#959FA3] w-full"
                />
              </div>
            </form>
            {/* buttons */}
            <div className="px-4 md:px-5 lg:px-6  pb-4 flex justify-between items-center gap-4 w-full">
              <button
                type="button"
                onClick={() => setShowLabelForm(false)}
                className="bg-my-primary-50 text-sm font-semibold px-6 py-3 capitalize text-my-gray-900 rounded-full mr-auto my-transition hover:bg-my-primary-500 hover:text-my-primary-50 flex items-center gap-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-my-primary-500 text-sm font-semibold px-6 py-3 capitalize text-white rounded-full ml-auto my-transition hover:bg-my-primary-50 hover:text-my-primary-500 flex items-center gap-2"
              >
                Create Label
                <IoMdArrowForward className="text-base"></IoMdArrowForward>
              </button>
            </div>
            {/* close button */}
            <button
              onClick={() => setShowLabelForm(false)}
              className="absolute top-2 right-2 flex justify-center items-center p-[10px] bg-my-primary-50 rounded-full my-transition hover:bg-my-primary-500 group"
            >
              <IoClose className="text-my-gray-900 text-lg group-hover:text-white my-transition"></IoClose>
            </button>
          </div>
        </div>
      )}

      <div className="md:col-span-3 bg-white rounded-md">
        {/* title */}
        <h3 className="px-4 md:px-5 lg:px-6 py-3 text-my-gray-900 font-semibold border-b border-neutral">
          Label
        </h3>

        {/* label */}
        <div className="text-sm py-6 px-4 md:px-5 lg:px-6 space-y-3">
          {labelData?.map((label, ind) => {
            const { circleColor, bgColor, title } = label;
            return (
              <div
                key={ind}
                style={{ backgroundColor: bgColor }}
                className="flex justify-between items-center gap-4 w-full  px-[8px] py-[6px] rounded-md"
              >
                <div className="flex items-center gap-2">
                  <button
                    style={{ backgroundColor: circleColor }}
                    className="rounded-full size-3"
                  ></button>
                  <p className="text-my-gray-900 font-medium">{title}</p>
                </div>
                <button>
                  <BsThreeDots></BsThreeDots>
                </button>
              </div>
            );
          })}
          <button
            onClick={() => {
              setShowLabelForm(true);
            }}
            className="bg-my-primary-500  rounded-full flex justify-center items-center gap-2 px-6 py-2 text-white font-semibold text-sm my-transition hover:bg-[#F0F6FF] hover:text-my-gray-900"
          >
            <MdAdd className="text-lg"></MdAdd> Create New Label
          </button>
        </div>
      </div>
    </>
  );
}

export default CalendarLabel;
