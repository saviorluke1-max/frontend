import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import FormErrMsg from "../components/FormErrMsg";
import axios from "axios";
import BASE_URL from "../components/urls";
import AuthLayout from "../components/AuthLayout";
import AuthHeading from "../components/AuthHeading";

const schema = yup.object().shape({
  pin: yup
    .string()
    .matches(/^\d{4}$/, "PIN must be exactly 4 digits")
    .required("PIN is required"),
});

/* Confirm this matches your backend's "resend PIN" endpoint */
const RESEND_PIN_ENDPOINT = "/resend-pin";

const Pin = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState(new Array(4).fill(""));
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const handleChange = (element, index) => {
    const value = element.value;
    if (!/^\d$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (index < 3 && value !== "") {
      document.getElementById(`pin-${index + 1}`).focus();
    }

    setValue("pin", newPin.join(""));
  };

  const submitForm = (data) => {
    setLoading(true);
    axios
      .post(`${BASE_URL}/pin`, data)
      .then(() => {
        navigate("/otp");
      })
      .catch((error) => {
        console.error("PIN verification error", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleResendPin = () => {
    setResending(true);
    axios
      .post(`${BASE_URL}${RESEND_PIN_ENDPOINT}`, { email: userEmail })
      .catch((error) => {
        console.error("Resend PIN error", error);
      })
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

      <form onSubmit={handleSubmit(submitForm)} className="mt-14" noValidate>
        {/* PIN boxes */}
        <div className="flex justify-center gap-3 sm:gap-4">
          {pin.map((digit, index) => (
            <input
              key={index}
              id={`pin-${index}`}
              type="password"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target, index)}
              onFocus={(e) => e.target.select()}
              aria-label={`PIN digit ${index + 1}`}
              className="h-12 w-12 rounded-lg border border-[#d9d9df] bg-white text-center text-xl text-black outline-none focus:border-[#1a1fb5] focus:ring-2 focus:ring-[#1a1fb5]/15 sm:h-14 sm:w-14"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
            />
          ))}
        </div>

        <FormErrMsg errors={errors} inputName="pin" />

        {/* Continue */}
        <button
          type="submit"
          disabled={loading}
          className={`mt-12 h-12 w-full rounded-xl text-base font-semibold text-white transition-colors ${
            loading
              ? "cursor-not-allowed bg-[#0b3ccf]/60"
              : "bg-[#0b3ccf] hover:bg-[#0932b0]"
          }`}
        >
          {loading ? "Loading..." : "Continue"}
        </button>

        {/* Resend */}
        <p className="mt-6 text-center text-sm font-medium text-[#1a1fb5]">
          Didn&rsquo;t receive a PIN?{" "}
          <button
            type="button"
            onClick={handleResendPin}
            disabled={resending}
            className="font-medium hover:underline disabled:opacity-60"
          >
            {resending ? "Sending..." : "Resend PIN"}
          </button>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Pin;
