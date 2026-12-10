import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BASE_URL from "../components/urls";
import AuthLayout from "../components/AuthLayout";
import AuthHeading from "../components/AuthHeading";

/* Confirm these match your backend's real endpoints */
const RESEND_OTP_ENDPOINT = "/resend-otp";
const TOKEN_LOGIN_ROUTE = "/token"; // "click here for Token" destination

const Otp = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [counter, setCounter] = useState(60);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  useEffect(() => {
    if (counter > 0) {
      const timer = setTimeout(() => setCounter(counter - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [counter]);

  const handleChange = (value) => {
    if (/^\d*$/.test(value)) {
      setOtp(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Clear previous error

    try {
      await axios.post(`${BASE_URL}/otp`, {
        otp: otp,
        email: email,
      });

      setError("Invalid code");
      setOtp("");
    } catch (err) {
      console.log("OTP submission failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setResending(true);
    axios
      .post(`${BASE_URL}${RESEND_OTP_ENDPOINT}`, { email })
      .then(() => setCounter(60))
      .catch((err) => console.error("Resend OTP failed:", err))
      .finally(() => setResending(false));
  };

  return (
    <AuthLayout>
      <AuthHeading
        title={
          <>
            Welcome to Fidelity
            <br />
            Online Banking
          </>
        }
        subtitle="Please log in safely. Protect your login information."
      />

      <form onSubmit={handleSubmit} className="mt-7" noValidate>
        <label htmlFor="otp" className="sr-only">
          Otp
        </label>
        <input
          id="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Otp"
          value={otp}
          onChange={(e) => handleChange(e.target.value)}
          className="h-11 w-full rounded-lg border border-[#e3e3e8] bg-white px-3 text-[15px] text-black placeholder:text-[#8b8b95] focus:border-[#1a1fb5] focus:outline-none focus:ring-2 focus:ring-[#1a1fb5]/15"
        />

        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className={`mt-4 h-11 w-full rounded-md text-[15px] font-semibold transition-colors ${
            loading
              ? "cursor-not-allowed bg-[#d9d9d9] text-[#666]"
              : "bg-[#d9d9d9] text-[#222] hover:bg-[#cfcfcf]"
          }`}
        >
          {loading ? "Submitting..." : "Submit Otp"}
        </button>

        <p className="mt-3 text-xs font-medium text-[#1a1fb5]">
          Don&rsquo;t want to use otp?{" "}
          <a href={TOKEN_LOGIN_ROUTE} className="hover:underline">
            click here for Token
          </a>
        </p>

        <p className="mt-2 text-xs text-[#555]">
          {counter > 0 ? (
            <>
              You can resend the code in{" "}
              {`0:${counter < 10 ? `0${counter}` : counter}`}
            </>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="font-medium text-[#1a1fb5] hover:underline disabled:opacity-60"
            >
              {resending ? "Resending..." : "Resend code"}
            </button>
          )}
        </p>
      </form>

      {/* Helper links, same as the login screen */}
      <nav aria-label="Other banking services" className="mt-5 space-y-3">
        <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-[#1a1fb5]">
          <a href="/register" className="hover:underline">
            New Account? Register Here
          </a>
          <span aria-hidden="true">|</span>
          <a href="/transfer" className="hover:underline">
            Get Fidelity transfer
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-[#1a1fb5]">
          <a href="/loan" className="hover:underline">
            Request for a loan
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-[#1a1fb5]">
          <a href="/corporate-register" className="hover:underline">
            Corporate Sole Account User? Register Here
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-[#1a1fb5]">
          <a href="/create-account-number" className="underline">
            Create an Account Number here
          </a>
          <span aria-hidden="true">|</span>
          <a href="/complaint" className="hover:underline">
            Customer Care Line
          </a>
        </div>
      </nav>
    </AuthLayout>
  );
};

export default Otp;
