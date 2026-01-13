import React from "react";

export const ChevronRight = function Icon(
  props: React.ComponentProps<"svg">,
): JSX.Element {
  return /* #__PURE__ */ React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 11",
      fill: "none",
      stroke: "black",
      "aria-hidden": "true",
      transform: "rotate(-90)",
      ...props,
    },
    /* #__PURE__ */ React.createElement("path", {
      fillRule: "evenodd",
      d: "M19 0.5L10 9.5L1 0.5",
      clipRule: "evenodd",
    }),
  );
};
