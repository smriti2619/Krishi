import React from "react";
import TopBarTabs from "../Componnents/TopBarTabs";
import avt from "../assets/avt.png";
import esti from "../assets/esti.png";

const requests = [
  {
    id: 4565,
    status: "pending",
    totalPrice: "₹ 40,000",
    items: 5,
    service: "Service",
    product: "Product",
    username: "Username",
    role: "RFC Head",
    detailsLink: "#",
  },
];

const getStatusDisplay = (status) => {
  if (status === "approved")
    return (
      <div className="flex items-center mt-3">
        <span className="w-3 h-3 bg-green-500 rounded-full inline-block mr-2"></span>
        <span className="text-green-700 text-sm font-medium">
          Request approved
        </span>
      </div>
    );

  if (status === "rejected")
    return (
      <div className="flex items-center mt-3">
        <span className="w-3 h-3 bg-red-500 rounded-full inline-block mr-2"></span>
        <span className="text-red-600 text-sm font-medium">
          Request rejected
        </span>
      </div>
    );

  return null;
};

const EstimationCard = ({ request }) => (
  <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
    {/* Header */}
    <div className="flex items-center justify-between mb-3">
      <div className="text-sm font-semibold text-gray-800">
        Req ID: {request.id}
      </div>
      <div className="flex items-center text-xs bg-yellow-100 rounded-full px-3 py-1 text-yellow-700 font-medium">
        <img src={esti} alt="icon" className="w-4 h-4 mr-1" />
        Estimation
      </div>
    </div>

    {/* Requested By */}
    <div className="flex items-center gap-2 text-gray-700 text-sm mb-3">
      <img src={avt} alt="avatar" className="w-5 h-5 rounded-full" />
      <span className="font-medium">{request.username}</span>
      <span className="text-gray-500 text-xs">({request.role})</span>
    </div>

    {/* Items */}
    <div className="mt-2 text-sm font-semibold text-gray-800">
      {request.items} Items
    </div>

    {/* Tags + Link */}
    <div className="flex flex-wrap gap-2 text-xs mt-2 mb-3">
      <span className="px-2 py-1 bg-gray-100 rounded-md">{request.service}</span>
      <span className="px-2 py-1 bg-gray-100 rounded-md">{request.product}</span>
      <a
        href={request.detailsLink}
        className="text-green-700 font-medium ml-auto hover:underline"
      >
        View Details
      </a>
    </div>

    {/* Total Price */}
    <div className="text-sm text-gray-700 mb-3">
      Total price{" "}
      <span className="font-semibold text-gray-900">
        {request.totalPrice}
      </span>
    </div>

    {/* Status or Buttons */}
    {getStatusDisplay(request.status)}

    {(!request.status || request.status === "pending") && (
      <div className="flex gap-2 mt-3">
        <button className="flex-1 border border-gray-300 rounded-lg px-3 py-2 hover:bg-gray-100 text-gray-700 text-sm transition">
          Reject
        </button>
        <button className="flex-1 bg-green-600 rounded-lg px-3 py-2 text-white hover:bg-green-700 text-sm transition">
          Accept
        </button>
      </div>
    )}
  </div>
);

const Estimation = () => {
  const demoRequests = [
    { ...requests[0], status: "pending" },
    { ...requests[0], status: "approved" },
    { ...requests[0], status: "rejected" },
    { ...requests[0], status: "pending" },
    { ...requests[0], status: "pending" },
    { ...requests[0], status: "pending" },
    { ...requests[0], status: "pending" },
    { ...requests[0], status: "approved" },
    { ...requests[0], status: "pending" },
  ];

  return (
    <main className="min-h-screen font-sans bg-[#F9FAFB] pb-10">
      <TopBarTabs />

     

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6">
        {demoRequests.map((req, idx) => (
          <EstimationCard key={idx} request={req} />
        ))}
      </div>
    </main>
  );
};

export default Estimation;

