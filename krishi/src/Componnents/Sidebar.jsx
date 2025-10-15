import { 
  ChartBarIcon, 
  ClipboardCheckIcon, 
  StatusOfflineIcon, 
  LogoutIcon, 
  ClipboardListIcon 
} from '@heroicons/react/outline';
import { Link, useLocation } from "react-router-dom";
import logo1 from "../assets/krishi.png";   // 👈 1st logo
import logo2 from "../assets/logo2.png";    // 👈 2nd logo

export default function Sidebar() {
  const location = useLocation();

  const getLinkClasses = (path) =>
    `flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
      location.pathname === path
        ? "bg-gray-200 text-gray-900 font-medium"
        : "text-gray-500 hover:bg-gray-100"
    }`;

  // Define which pages show which logo
  const logo1Pages = ["/dashboard", "/dashboard/approvals", "/tractors"];
  const logo2Pages = ["/inventory", "/logistics", "/refurbishment"];


  let activeLogo = logo2; 
  if (logo2Pages.includes(location.pathname)) {
    activeLogo = logo2;
  }

  const logoClass =
    activeLogo === logo2
      ? "w-[36px] h-[28px]" 
      : "w-[130px] h-auto"; 

  return (
    <div className="flex flex-col h-screen w-64 bg-[#F9F9F9] shadow-sm border-r border-gray-300">
      
      {/* Logo Section */}
      <div className="flex items-start justify-start px-6 py-6">
        <img 
          src={activeLogo} 
          alt="Sidebar Logo" 
          className={`${logoClass} object-contain`} 
        />
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 mt-4">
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
            <Link to="/refurbishment" className={getLinkClasses("/refurbishment")}>
              <ClipboardListIcon className="h-5 w-5 mr-3" />
              Refurbishment
            </Link>
          </li>

          <div className="border-t border-gray-300 my-3"></div>

          <li>
            <Link to="/inventory" className={getLinkClasses("/inventory")}>
              <ChartBarIcon className="h-5 w-5 mr-3" />
              Inventory
            </Link>
          </li>

          <li>
            <Link to="/logistics" className={getLinkClasses("/logistics")}>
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


