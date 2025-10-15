import React from "react";
import TopBarTabs from "../Componnents/TopBarTabs";

const statusOptions = [
  { text: "", btns: true },
  { text: "Request approved", color: "green", icon: "🟢", btns: false },
  { text: "Request rejected", color: "red", icon: "🔴", btns: false },
];

const approvalData = Array(12).fill({
  reqId: "4565",
  username: "Username(RFC Head)",
  model: "C50",
  name: "TATA Tractor (2016)",
  price: "13 Lakhs",
  status: "",
});

const Approvals = () => {
  return (
    <main className="min-h-screen font-sans bg-[#F9FAFB]">
      {/* Reusable Top Bar + Tabs */}
      <TopBarTabs />

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
        {approvalData.map((item, i) => (
          <ApprovalCard key={i} {...item} statusIdx={i === 1 ? 1 : i === 2 ? 2 : 0} />
        ))}
      </div>
    </main>
  );
};

function ApprovalCard({ reqId, username, model, name, price, statusIdx }) {
  const status = statusOptions[statusIdx];

  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col gap-2 border border-gray-100 w-full">
      {/* Header */}
      <div className="flex justify-between">
        <span className="font-semibold text-gray-700 text-sm">Req ID: {reqId}</span>
        <span className="flex items-center text-xs text-purple-700 bg-purple-100 rounded px-2 py-0.5 font-semibold">
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <rect width="16" height="16" x="4" y="4" rx="2" />
            <path d="M7 8h10M7 12h4m-4 4h10" />
          </svg>
          Valuation
        </span>
      </div>

      {/* Details */}
      <div className="text-gray-600 text-xs">
        Requested by <span className="font-semibold">{username}</span>
      </div>
      <div className="font-semibold text-gray-900">{name}</div>
      <div className="flex justify-between text-sm text-gray-500 mb-1">
        <div>
          Valuation price <span className="font-medium text-gray-700">{price}</span>
        </div>
        <div className="flex items-center">
          <svg
            className="w-4 h-4 mr-1 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-7.364l-1.414 1.414M7.05 16.95l-1.414 1.414M16.95 16.95l1.414 1.414M7.05 7.05L5.636 5.636" />
          </svg>
          <button className="underline text-sm text-gray-800 font-medium">Warranty Terms</button>
        </div>
      </div>

      {/* Status or Actions */}
      {status.btns ? (
        <div className="flex gap-3 mt-2">
          <button className="flex-1 text-gray-800 border border-gray-300 rounded py-2 hover:bg-gray-100 font-medium">
            Reject
          </button>
          <button className="flex-1 bg-[#057A55] text-white rounded py-2 hover:bg-green-700 font-medium shadow">
            Accept
          </button>
        </div>
      ) : (
        <div className="mt-3 flex items-center text-sm gap-2">
          <span>{status.icon}</span>
          <span className={`text-${status.color}-600 font-medium`}>{status.text}</span>
        </div>
      )}
    </div>
  );
}

export default Approvals;

