import React from "react";

export const SocialButton = ({ name }) => {
  return (
    <a
      href="#"
      className=" flex items-center justify-center font-semibold w-68 h-10 rounded-lg bg-[hsl(0_0%_20%)]"
    >
      {name}
    </a>
  );
};
