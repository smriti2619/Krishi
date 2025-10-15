import React, { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const tabs = [
  "Valuation Approvals",
  "Estimation",
  "Quotation",
  "Payment Approval",
];

const categories = ["Tractors", "Cars", "Bikes"];

const TopBarTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [category, setCategory] = useState(categories[0]);
  const navigate = useNavigate();

  const handleTabClick = (index) => {
    setActiveTab(index);
    if (tabs[index] === "Estimation") {
      navigate("/dashboard/estimation");
    }
  };

  return (
    <div>
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row justify-between p-6 items-center border-r border-b border-gray-300 bg-white mb-4 h-[69px]">
        <h2 className="text-2xl font-semibold mb-2 sm:mb-0">Approvals</h2>
      </div>

      {/* Tabs & Category */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between h-auto sm:h-[42px] p-4 sm:p-6 gap-4 sm:gap-0">
        {/* Tabs */}
        <div className="flex flex-wrap sm:flex-nowrap space-x-4 sm:space-x-8">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              className={`relative pb-2 text-sm sm:text-base ${
                activeTab === index ? "text-black" : "text-gray-400"
              } font-medium focus:outline-none`}
              onClick={() => handleTabClick(index)}
            >
              {tab}
              {activeTab === index && (
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black" />
              )}
            </button>
          ))}
        </div>

        {/* Category Dropdown */}
        <div className="flex items-center border rounded-xl bg-white border-gray-300 w-full sm:w-[243px] justify-between px-3 py-1">
          <span className="text-gray-500 text-sm sm:text-base">Category :</span>
          <div className="flex items-center">
            <select
              className="appearance-none bg-transparent text-black font-medium focus:outline-none text-sm sm:text-base"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
            <RiArrowDropDownLine className="h-6 w-6 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBarTabs;
