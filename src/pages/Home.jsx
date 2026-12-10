import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import axios from "axios";
import BASE_URL from "../components/urls";
import FormErrMsg from "../components/FormErrMsg";
import AuthLayout from "../components/AuthLayout";
import AuthHeading from "../components/AuthHeading";

const schema = yup.object().shape({
  email: yup.string().required("Email is required"),
  password: yup.string().required("Password is required"),
});

/* Update these paths so they match your router */
const FORGOT_USERNAME_ROUTE = "/forgot-username";
const FORGOT_PASSWORD_ROUTE = "/forgot-password";

/* Rows match the design exactly (separators included) */
const linkRows = [
  [
    { label: "New Account? Register Here", to: "/register", pipe: true },
    { label: "Get Fidelity transfer", to: "/transfer" },
  ],
  [{ label: "Request for a loan", to: "/loan" }],
  [
    {
      label: "Corporate Sole Account User? Register Here",
      to: "/corporate-register",
      pipe: true,
    },
  ],
  [
    {
      label: "Create an Account Number here",
      to: "/create-account-number",
      pipe: true,
      underline: true,
    },
    { label: "Customer Care Line", to: "/complaint" },
  ],
];

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  // Styling only: grey (as in the design) until both fields are filled
  const canSubmit = Boolean(watch("email")) && Boolean(watch("password"));

  const togglePassword = () => setShowPassword(!showPassword);

  const submitForm = (data) => {
    setLoading(true);
    axios
      .post(`${BASE_URL}/`, data)
      .then((response) => {
        localStorage.setItem("email", data.email);
        navigate("/pin");
      })
      .catch((error) => {
        console.error("Login error", error);
      })
      .finally(() => setLoading(false));
  };

  const inputClass =
    "w-full h-11 rounded-lg border border-[#e3e3e8] bg-white pl-3 pr-11 text-[15px] text-black " +
    "placeholder:text-[#8b8b95] focus:border-[#1a1fb5] focus:outline-none focus:ring-2 focus:ring-[#1a1fb5]/15";

  const smallLink = "text-[11px] font-medium text-[#1a1fb5] hover:underline";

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

      <form
        onSubmit={handleSubmit(submitForm)}
        className="mt-7 space-y-4"
        noValidate
      >
        {/* Username (submitted as "email") */}
        <div>
          <div className="relative">
            <label htmlFor="email" className="sr-only">
              Username
            </label>
            <input
              id="email"
              type="text"
              autoComplete="username"
              placeholder="Username"
              {...register("email")}
              className={inputClass}
            />
            <FaUser
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-base text-[#1a1fb5]"
            />
          </div>
          <div className="mt-1 flex justify-end">
            <Link to={FORGOT_USERNAME_ROUTE} className={smallLink}>
              Forgot your username?
            </Link>
          </div>
          <FormErrMsg errors={errors} inputName="email" />
        </div>

        {/* Password */}
        <div>
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Password"
              {...register("password")}
              className={inputClass}
            />
            <button
              type="button"
              onClick={togglePassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1a1fb5]"
            >
              {showPassword ? (
                <AiFillEyeInvisible className="text-xl" />
              ) : (
                <AiFillEye className="text-xl" />
              )}
            </button>
          </div>
          <div className="mt-1 flex justify-end">
            <Link to={FORGOT_PASSWORD_ROUTE} className={smallLink}>
              Forgot your password?
            </Link>
          </div>
          <FormErrMsg errors={errors} inputName="password" />
        </div>

        {/* Sign In */}
        <button
          type="submit"
          disabled={loading}
          className={`h-11 w-full rounded-md text-[15px] font-semibold transition-colors ${
            loading
              ? "cursor-not-allowed bg-[#d9d9d9] text-[#666]"
              : canSubmit
                ? "bg-[#0b3ccf] text-white hover:bg-[#0932b0]"
                : "bg-[#d9d9d9] text-[#222] hover:bg-[#cfcfcf]"
          }`}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Helper links */}
      <nav aria-label="Other banking services" className="mt-4 space-y-3">
        {linkRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-[#1a1fb5]"
          >
            {row.map((item) => (
              <React.Fragment key={item.label}>
                <Link
                  to={item.to}
                  className={`hover:underline ${item.underline ? "underline" : ""}`}
                >
                  {item.label}
                </Link>
                {item.pipe && <span aria-hidden="true">|</span>}
              </React.Fragment>
            ))}
          </div>
        ))}
      </nav>
    </AuthLayout>
  );
};

export default Login;
