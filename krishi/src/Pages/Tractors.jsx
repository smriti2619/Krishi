import React, { useState } from 'react';
import email from "../assets/email.png";
import phone from "../assets/phone.png";

const tractors = [
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Dudás Nikolett",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Dispatched",
    rtoStatus: "Dispatched",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Robert Fox",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Dispatched",
    rtoStatus: "Dispatched",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Cody Fisher",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Under valuation",
    rtoStatus: "Under valuation",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Cody Fisher",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "In payments",
    rtoStatus: "In payments",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Cody Fisher",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Dispatched",
    rtoStatus: "Dispatched",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Floyd Miles",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "New",
    rtoStatus: "New",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Arlene McCoy",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Under valuation",
    rtoStatus: "Under valuation",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Arlene McCoy",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "Under valuation",
    rtoStatus: "Under valuation",
  },
  {
    item: "TATA Tractor (2016)",
    model: "C50",
    seller: "Arlene McCoy",
    email: "robertfox@example.com",
    phone: "(671) 555-0110",
    status: "New",
    rtoStatus: "New",
  },
];

const statusStyle = {
  Dispatched: "bg-blue-100 text-blue-600",
  "Under valuation": "bg-purple-100 text-purple-600",
  "In payments": "bg-yellow-100 text-yellow-700",
  New: "bg-yellow-50 text-yellow-800",
};

const StatusBadge = ({ value }) => (
  <span className={`text-xs px-3 py-1 rounded-xl font-medium ${statusStyle[value] || "bg-gray-100 text-gray-800"}`}>
    {value}
  </span>
);

const Tractors = () => {
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(tractors.length / itemsPerPage);

  // Slice tractors for pagination
  const startIndex = (activePage - 1) * itemsPerPage;
  const currentTractors = tractors.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between p-6 items-center border-r border-b border-gray-300 bg-white mb-4 h-[69px]">
        <h2 className="text-2xl font-semibold mb-2 sm:mb-0">Tractors</h2>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-md border border-[#E4E4E4] m-4 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Tractors Listing</h2>
          <input
            className="border rounded-lg px-4 py-1 w-1/3 focus:outline-none"
            placeholder="Search"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-[#F9FAFB] border border-[#E4E4E4]">
              <tr>
                <th className="py-3 px-4 text-left font-medium">Item Details</th>
                <th className="py-3 px-4 text-left font-medium">Seller Name</th>
                <th className="py-3 px-4 text-left font-medium">Contact Details</th>
                <th className="py-3 px-4 text-left font-medium">Status</th>
                <th className="py-3 px-4 text-left font-medium">RTO Status</th>
                <th className="py-3 px-4 text-left font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentTractors.map((tractor, idx) => (
                <tr key={idx} className="bg-white hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="font-medium">{tractor.item}</div>
                    <div className="text-xs text-gray-500">Model: {tractor.model}</div>
                  </td>
                  <td className="py-3 px-4">{tractor.seller}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <img src={email} alt="" className='w-[20px] h-[20px]' />
                      <span className="underline text-black">{tractor.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <img src={phone} alt='' className='h-[15px] w-[15px]' />
                      <span>{tractor.phone}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge value={tractor.status} />
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge value={tractor.rtoStatus} />
                  </td>
                  <td className="py-3 px-4">
                    <button className="p-2 rounded hover:bg-gray-100">⋮</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Divider */}
        <hr className="border-t border-gray-300 my-4 mb-0" />

        {/* Pagination */}
        <div className="flex items-center justify-between py-4 px-2">
          <span className="text-xs text-gray-700">
            Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, tractors.length)} of {tractors.length} results
          </span>

          <div className="flex items-center gap-1">
            {/* Back button */}
            <button
              className="px-2 py-1 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-50"
              onClick={() => setActivePage((prev) => Math.max(prev - 1, 1))}
              disabled={activePage === 1}
            >
              &lt; Back
            </button>

            {/* Page numbers */}
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`w-8 h-8 flex items-center justify-center rounded-lg ${
                  activePage === i + 1
                    ? "bg-green-500 text-white"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
                onClick={() => setActivePage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            {/* Next button */}
            <button
              className="px-2 py-1 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-50"
              onClick={() => setActivePage((prev) => Math.min(prev + 1, totalPages))}
              disabled={activePage === totalPages}
            >
              Next &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tractors;
