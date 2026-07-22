import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-[9999] hidden h-8 w-8 rounded-full border border-[#c7a27b] mix-blend-difference md:block"
      style={{
        left: position.x - 16,
        top: position.y - 16,
        transition: "left .08s linear, top .08s linear",
      }}
    />
  );
}