import React from "react";

export const SocialButton = ({ name }) => {
  return (
    <button className="font-semibold w-68 h-10 rounded-lg bg-[hsl(0_0%_20%)]">
      {name}
    </button>
  );
};
