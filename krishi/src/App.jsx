import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import LoginWithEmail from "./LoginWithEmail";
import EmailOtp from "./EmailOtp";
import PhoneOtp from "./PhoneOtp";

import DashboardLayout from "./Componnents/DashboardLayout";
import Approvals from "./Pages/Approvals";
import Estimation from "./Pages/Estimation";
import Tractors from "./Pages/Tractors";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login-with-email" element={<LoginWithEmail />} />
        <Route path="/email-otp" element={<EmailOtp />} />
        <Route path="/phone-otp" element={<PhoneOtp />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="/dashboard/approvals" element={<Approvals />} />
           <Route path="/dashboard/estimation" element={<Estimation />} />
                      <Route path="/dashboard/tractors" element={<Tractors />} />
          

        </Route>
      </Routes>
    </Router>
  );
};

export default App;
