import React from "react";
import logo from "../../krishi/src/assets/logo.png";
import { CiMobile4 } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const LoginWithEmail = () => {
     const navigate = useNavigate();

  const handleEmailOtp= () => {
    navigate("/email-otp");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#e9f5f2] relative">
      {/* Header */}
      <div className="bg-[#057A55] relative h-[500px]">
        <div className="mx-auto flex items-center justify-between px-8 pt-8">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="" className="w-[195px] h-[45px]" />
          </div>
          {/* Links */}
          <div className="font-general flex items-center space-x-4 text-white font-medium text-base leading-[22px] tracking-[0%]">
            <a href="#" className="hover:underline">
              Terms of use
            </a>
            <span>•</span>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
        {/* Subtle grid effect */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="smallGrid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#smallGrid)" />
          </svg>
        </div>
      </div>

      {/* Centered card */}
      <div className="absolute left-1/2 top-[380px] transform -translate-x-1/2 bg-white rounded-xl shadow-xl w-full max-w-md border border-[#e3e6eb] p-8 z-20">
        {/* Title and prompt */}
        <h2 className="text-2xl font-semibold text-gray-700 mb-1">
          Login with
        </h2>
        <p className="text-sm text-gray-500 mb-4">Enter your email address</p>

        <div className="flex items-center  mb-4">
          <input
            type="email"
            placeholder="smriti@gm"
            className="flex-1 px-3 py-2 border rounded-md border-gray-300 focus:outline-none rounded-r-md text-gray-700 bg-white"
          />
        </div>

        {/* Send OTP button */}
        <button className="w-full bg-[#16865d] text-white rounded-md py-2 font-medium transition hover:bg-[#117c56] mb-4" onClick={handleEmailOtp}>
          Send OTP
        </button>

        {/* Email OTP button */}
        <button className="w-full flex items-center justify-center space-x-2 bg-gray-100 border border-gray-200 text-gray-700 rounded-md py-2 font-medium transition hover:bg-gray-200">
          <CiMobile4 />

          <span>Login via Mobile OTP</span>
        </button>
      </div>
    </div>
  );
};

export default LoginWithEmail;
