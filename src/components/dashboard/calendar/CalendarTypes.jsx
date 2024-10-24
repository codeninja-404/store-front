function CalendarTypes() {
  return (
    <>
      <div className="bg-white rounded-md">
        {/* title */}
        <h3 className="px-4 md:px-5 lg:px-6 py-3 text-my-gray-900 font-semibold border-b border-neutral">
          Types
        </h3>

        {/* types */}
        <div className="text-sm text-my-gray-900 flex justify-between items-center gap-4 py-6 px-4 md:px-5 lg:px-6">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="task" name="task" defaultChecked />
            <label htmlFor="task">Task</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="events" name="events" defaultChecked />
            <label htmlFor="events">Events</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default CalendarTypes;
