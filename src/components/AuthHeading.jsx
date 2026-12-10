import React from "react";

/*
  Shared heading block for the auth screens:
  blue bold title, dark subtitle, and the blue divider line.
*/
const AuthHeading = ({ title, subtitle, divider = true }) => (
  <header className="mt-6">
    <h1 className="text-2xl font-bold leading-[1.25] text-[#1a1fb5] sm:text-[1.65rem]">
      {title}
    </h1>
    {subtitle && (
      <p className="mt-4 text-[15px] leading-snug text-[#222]">{subtitle}</p>
    )}
    {divider && <div className="mt-5 h-0.5 w-full bg-[#1a1fb5]" />}
  </header>
);

export default AuthHeading;