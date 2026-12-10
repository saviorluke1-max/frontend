import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

const MAX_LENGTH = 1000;

const StartUp = () => {
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Load saved input from localStorage on component mount
  useEffect(() => {
    const savedInput = localStorage.getItem("startupInput");
    if (savedInput) {
      setTextInput(savedInput);
    }
  }, []);

  // Save to localStorage whenever input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    setTextInput(value);
    localStorage.setItem("startupInput", value);
  };

  const handleSubmit = () => {
    setLoading(true);
    // Save the final input to localStorage
    localStorage.setItem("startupInput", textInput);

    // Simulate processing time
    setTimeout(() => {
      setLoading(false);
      // You can add navigation logic here when integrated with your router
      console.log("Navigating to login page...");
      navigate("/home");
    }, 1000);
  };

  const isButtonEnabled = textInput.trim().length > 0;

  return (
    <AuthLayout>
      {/* Heading */}
      <header className="mt-6">
        <h1 className="text-2xl font-bold text-[#1a1fb5] sm:text-[1.65rem]">
          Submit a Complaint
        </h1>
        <p className="mt-3 text-[15px] leading-snug text-[#444]">
          Tell us about the issue you&rsquo;re experiencing so we can assist
          you.
        </p>
      </header>

      {/* Complaint box */}
      <div className="mt-6">
        <div className="rounded-xl border border-[#e3e3e8] bg-white p-4">
          <textarea
            value={textInput}
            onChange={handleInputChange}
            maxLength={MAX_LENGTH}
            placeholder="Describe your complaint in detail..."
            rows={5}
            className="h-28 w-full resize-none border-none text-[15px] text-[#222] outline-none placeholder:text-[#9a9aa2]"
          />
          <div className="mt-1 text-right text-xs text-[#9a9aa2]">
            {textInput.length}/{MAX_LENGTH}
          </div>
        </div>
      </div>

      {/* Submit Complaint */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!isButtonEnabled || loading}
        className={`mt-8 h-12 w-full rounded-xl text-base font-semibold text-white transition-colors ${
          !isButtonEnabled
            ? "cursor-not-allowed bg-[#9fb3e8]"
            : loading
              ? "cursor-not-allowed bg-[#0b3ccf]/70"
              : "bg-[#0b3ccf] hover:bg-[#0932b0]"
        }`}
      >
        {loading ? "Submitting..." : "Submit Complaint"}
      </button>
    </AuthLayout>
  );
};

export default StartUp;
