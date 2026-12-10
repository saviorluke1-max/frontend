import React from "react";
import logo from "../assets/logo.png"; // Adjust the path to your logo

/*
  Shared shell for the auth screens (Login, PIN, OTP, Complaint):
  Texrat logo top-right + the blue/green wave pinned to the bottom.
  Reuse this on every page so the design is written only once.
*/
const AuthLayout = ({ children }) => (
  <div className="relative min-h-screen overflow-hidden bg-white font-sans">
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-44 pt-8 sm:max-w-lg sm:pt-14">
      <div className="flex justify-end">
        <img src={logo} alt="Texrat" className="h-auto w-32 sm:w-36" />
      </div>
      {children}
    </div>

    <svg
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-24 w-full sm:h-32"
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="waveLight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d6e6fd" />
          <stop offset="100%" stopColor="#bcd5f8" />
        </linearGradient>
        <linearGradient id="waveMid" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#a9c9f6" />
          <stop offset="100%" stopColor="#bfe0d6" />
        </linearGradient>
        <linearGradient id="waveGreen" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#9ede96" />
          <stop offset="100%" stopColor="#4fbd5c" />
        </linearGradient>
      </defs>
      <path
        d="M0,38 C55,22 115,52 195,56 C255,59 300,68 345,80 L0,80 Z"
        fill="url(#waveLight)"
      />
      <path
        d="M130,80 C215,70 295,56 355,26 C375,16 390,8 400,0 L400,80 Z"
        fill="url(#waveMid)"
      />
      <path
        d="M215,80 C285,74 345,52 380,24 C390,16 396,8 400,2 L400,80 Z"
        fill="url(#waveGreen)"
      />
    </svg>
  </div>
);

export default AuthLayout;
