import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
// Import Select components

const CustomTable = ({ columns = [], data = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5); // Default items per page

  // Calculate the start and end index for slicing the data
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  // Get the current page's data
  const currentData = data.slice(startIndex, endIndex);

  // Calculate total pages
  const totalPages = Math.ceil(data.length / pageSize);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle changing the number of rows per page
  const handlePageSizeChange = (value) => {
    setPageSize(parseInt(value, 10)); // Update the page size
    setCurrentPage(1); // Reset to the first page
  };

  // Create a range of page numbers to display
  const getPageNumbers = () => {
    let pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md">
      <div className="p-4 bg-white rounded-lg">
        <div className="rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 !rounded-lg">
            <thead className="bg-my-primary ">
              <tr>
                {/* Add Row Number Header */}
                <th className="px-6 py-3 text-left text-lg  font-medium text-white uppercase tracking-wider">
                  NO.
                </th>
                {/* Table Headers */}
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-lg font-medium text-white uppercase tracking-wider"
                  >
                    {column.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentData.map((item, index) => (
                <tr key={item.key}>
                  {/* Render Row Number */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {startIndex + index + 1}
                  </td>
                  {/* Render table rows */}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-6 py-4 whitespace-nowrap"
                    >
                      {column.render
                        ? column.render(item[column.dataIndex], item)
                        : item[column.dataIndex]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-t">
        <div></div>

        <div className="flex space-x-2">
          {/* Display page numbers */}
          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 text-sm font-medium border-2 rounded-md ${
                currentPage === page ? " bg-gray-200 border-2" : "bg-white"
              }`}
            >
              {page}
            </button>
          ))}

          {/* Dropdown to select rows per page using shadcn Select */}
          <div className="flex items-center space-x-2">
            <label
              htmlFor="rowsPerPage"
              className="text-sm text-gray-700"
            ></label>
            <Select
              value={pageSize.toString()}
              onValueChange={handlePageSizeChange}
            >
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};

// Prop types validation
CustomTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      dataIndex: PropTypes.string.isRequired,
      render: PropTypes.func, // Support custom render functions
    })
  ).isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      booking: PropTypes.string,
    })
  ).isRequired,
};

export default CustomTable;
