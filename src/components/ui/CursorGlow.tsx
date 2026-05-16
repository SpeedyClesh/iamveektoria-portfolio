"use client";
import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed w-[500px] h-[500px] rounded-full z-0"
      style={{
        background:
          "radial-gradient(circle, rgba(212,0,122,0.05) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)",
        transition: "left 0.15s ease, top 0.15s ease",
      }}
    />
  );
}
