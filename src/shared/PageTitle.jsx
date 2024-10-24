import React from "react";

const PageTitle = ({ title }) => {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      {/* <hr className="border-b-2 border-gray-300 mt-2" /> */}
    </div>
  );
};

export default PageTitle;
