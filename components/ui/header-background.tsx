"use client";
import React from "react";

type ResponsiveMinScroll = {
  base?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  "2xl"?: number;
};

function getMinScroll(
  minScroll: number | ResponsiveMinScroll,
  width: number,
): number {
  if (typeof minScroll === "number") return minScroll;

  const breakpoints = [
    { key: "2xl", width: 1536 },
    { key: "xl", width: 1280 },
    { key: "lg", width: 1024 },
    { key: "md", width: 768 },
    { key: "sm", width: 640 },
  ] as const;

  for (const breakpoint of breakpoints) {
    const value = minScroll[breakpoint.key];
    if (width >= breakpoint.width && value !== undefined) return value;
  }

  return minScroll.base ?? 50;
}

export default function HeaderBackground({
  minScroll = 50,
}: {
  minScroll?: number | ResponsiveMinScroll;
}) {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY >= getMinScroll(minScroll, window.innerWidth));
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [minScroll]);

  return (
    <div
      className={`bg-background/90 pointer-events-none absolute inset-0 -z-10 h-full w-full transition-opacity duration-500 ease-in-out ${show ? "opacity-100" : "opacity-0"} `}
    />
  );
}
