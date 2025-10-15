import React, { useRef } from "react";
import logo from "../../krishi/src/assets/logo.png";
import BackButton from "./BackButton";
import { useNavigate } from "react-router-dom";


const PhoneOtp = () => {
      const inputs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Handle moving to next input
  const handleChange = (e, idx) => {
    const value = e.target.value;
    if (value && idx < 4) {
      inputs[idx + 1].current.focus();
    }
    if (value.length > 1) {
      e.target.value = value.slice(0, 1);
    }
  };

  // Handle backspace
  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !e.target.value && idx > 0) {
      inputs[idx - 1].current.focus();
    }
  };
 const navigate = useNavigate();

  const handleVerifyLogin = () => {
    navigate("/dashboard");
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
     

      <button className="mb-3" aria-label="Back">
          <BackButton />
      </button>
      <div>
        <h2 className="font-bold text-2xl mb-1">OTP Verification</h2>
        <p className="text-gray-500 mb-6">
          Enter the verification code we just sent to
          <br />
          your Mobile number
        </p>
        <form>
          <div className="flex gap-2 mb-6">
            {[0, 1, 2, 3,4].map((i) => (
              <input
                key={i}
                ref={inputs[i]}
                maxLength={1}
                className="w-14 h-14 rounded-lg border transition-all border-gray-300 text-center text-2xl font-semibold focus:outline-none focus:border-green-500"
                type="text"
                inputMode="numeric"
                onChange={e => handleChange(e, i)}
                onKeyDown={e => handleKeyDown(e, i)}
                autoFocus={i === 0}
              />
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-3 mb-3 rounded-lg bg-[#057A55] hover:bg-green-800 transition-all text-white text-lg font-semibold"
       onClick={handleVerifyLogin}   >
            Verify & Login
          </button>
        </form>
        <div className="text-center mt-2 text-gray-500 text-sm">
          Didn’t receive a code?
          <button className="ml-1 text-[#057A55] hover:underline font-medium">
            Resend
          </button>
        </div>
      </div>















      </div>
    </div>
  );
};

export default PhoneOtp;