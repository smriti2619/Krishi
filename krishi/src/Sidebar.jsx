import { 
  ChartBarIcon, 
  ClipboardCheckIcon, 
  StatusOfflineIcon, 
  LogoutIcon, 
  ClipboardListIcon 
} from '@heroicons/react/outline';
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo2.png";  // path fix

export default function Sidebar() {
  const location = useLocation();

  // Helper for active link
  const getLinkClasses = (path) =>
    `flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
      location.pathname === path
        ? "bg-gray-200 text-gray-900 font-medium"
        : "text-gray-500 hover:bg-gray-100"
    }`;

  return (
    <div className="flex flex-col h-screen w-64 bg-gray-50 shadow-sm">
      {/* Logo */}
      <div className="flex items-center px-6 py-6">
        <img src={logo} alt="logo" className="w-[36px] h-[28px]" />
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          <li>
            <Link to="/dashboard" className={getLinkClasses("/dashboard")}>
              <StatusOfflineIcon className="h-5 w-5 mr-3" />
              Dashboard
            </Link>
          </li>

          <p className="text-xs mt-5 mb-2 px-3 text-gray-900 font-semibold">RFC</p>

          <li>
            <Link to="/dashboard/approvals" className={getLinkClasses("/dashboard/approvals")}>
              <ClipboardCheckIcon className="h-5 w-5 mr-3" />
              Approvals
            </Link>
          </li>

          <li>
            <Link to="/dashboard/tractors" className={getLinkClasses("/dashboard/tractors")}>
              <ChartBarIcon className="h-5 w-5 mr-3" />
              Tractors
            </Link>
          </li>

          <li>
            <Link to="/dashboard/refurbishment" className={getLinkClasses("/dashboard/refurbishment")}>
              <ClipboardListIcon className="h-5 w-5 mr-3" />
              Refurbishment
            </Link>
          </li>

          <div className="border-t border-gray-300 my-3"></div>

          <li>
            <Link to="/dashboard/inventory" className={getLinkClasses("/dashboard/inventory")}>
              <ChartBarIcon className="h-5 w-5 mr-3" />
              Inventory
            </Link>
          </li>

          <li>
            <Link to="/dashboard/logistics" className={getLinkClasses("/dashboard/logistics")}>
              <ClipboardListIcon className="h-5 w-5 mr-3" />
              Logistics
            </Link>
          </li>
        </ul>
      </nav>

      {/* Logout Section */}
      <div className="flex items-center mb-6 mt-auto px-6">
        <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center mr-3">
          <span className="font-semibold text-gray-600">M</span>
        </div>
        <button className="flex items-center text-gray-800 font-medium hover:text-red-500">
          <LogoutIcon className="h-5 w-5 mr-2" />
          Logout
        </button>
      </div>
    </div>
  );
}
