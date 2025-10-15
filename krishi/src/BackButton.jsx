import React from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";

const BackButton = ({ goBackSteps = 1, customStyle }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-goBackSteps); // goBackSteps allows going back multiple pages if needed
  };

  return (
    <div
      onClick={handleGoBack}
      style={{ color:"#1A1C1E", cursor: "pointer", display: "inline-flex", alignItems: "center", ...customStyle }}
    >
      <IoArrowBackSharp size={24} />
    </div>
  );
};

export default BackButton;