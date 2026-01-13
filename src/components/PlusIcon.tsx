import React from "react";

export const PlusIcon = function Icon(
  props: React.ComponentProps<"svg">,
): JSX.Element {
  return /* #__PURE__ */ React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 71 71",
      fill: "currentColor",
      "aria-hidden": "true",
      ...props,
    },
    /* #__PURE__ */ React.createElement("path", {
      fillRule: "evenodd",
      d: "M0.782227 37.1665H70.8622V33.6465H0.782227V37.1665Z",
      clipRule: "evenodd",
    }),
    /* #__PURE__ */ React.createElement("path", {
      fillRule: "evenodd",
      d: "M37.5825 70.4468L37.5825 0.366775L34.0625 0.366776L34.0625 70.4468L37.5825 70.4468Z",
      clipRule: "evenodd",
    }),
  );
};
