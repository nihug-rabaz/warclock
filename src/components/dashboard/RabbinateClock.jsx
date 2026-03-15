import React, { useEffect, useRef, useState } from "react";

export default function RabbinateClock({ imageUrl, mode = "digital" }) {
  const [time, setTime] = useState(new Date());
  const [isSpinning, setIsSpinning] = useState(false);
  const spinTimeoutRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const startSpin = () => {
    setIsSpinning(true);
    if (spinTimeoutRef.current) {
      clearTimeout(spinTimeoutRef.current);
    }
    spinTimeoutRef.current = setTimeout(() => {
      setIsSpinning(false);
    }, 3000);
  };

  useEffect(() => {
    const scheduleNext = () => {
      const now = new Date();
      const next = new Date(now);
      next.setMinutes(0, 0, 0);
      next.setHours(now.getHours() + 1);
      return next.getTime() - now.getTime();
    };

    const timeout = setTimeout(() => {
      startSpin();
      const hourly = setInterval(startSpin, 60 * 60 * 1000);
      spinTimeoutRef.current = hourly;
    }, scheduleNext());

    return () => {
      clearTimeout(timeout);
      if (spinTimeoutRef.current) {
        clearInterval(spinTimeoutRef.current);
      }
      spinTimeoutRef.current = null;
    };
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds();

  const hoursAngle = ((time.getHours() % 12) + time.getMinutes() / 60) * 30;
  const minutesAngle = time.getMinutes() * 6;
  const secondsAngle = seconds * 6;

  return (
    <div className="rounded-[28px] border border-transparent bg-transparent p-4 shadow-none">
      <div
        className="relative mx-auto aspect-square w-full max-w-[230px]"
        style={{ perspective: "900px" }}
      >
        <div
          className="relative z-10 h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            animation: isSpinning ? "rkFlip360 3s ease-in-out" : "none",
            willChange: "transform",
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden" }}
          >
            <img
              src={imageUrl}
              alt="Clock image"
              className="h-full w-full rounded-full object-cover shadow-md"
            />
            {mode === "digital" ? (
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-5 text-[35px] font-bold tracking-[0.14em] text-[#122033]"
                  style={{ fontFamily: '"DS-Digital", monospace' }}
                >
                  <span>{hours}</span>
                  <span>{minutes}</span>
                </span>
              </div>
            ) : (
              <div className="absolute inset-0 z-20">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <g transform="translate(50 50)">
                    {Array.from({ length: 12 }).map((_, index) => {
                      if (index % 3 !== 0) return null;
                      const angle = (index * 30 * Math.PI) / 180;
                      const outerR = 48;
                      const innerR = 44;
                      const textR = 40;
                      const x1 = outerR * Math.sin(angle);
                      const y1 = -outerR * Math.cos(angle);
                      const x2 = innerR * Math.sin(angle);
                      const y2 = -innerR * Math.cos(angle);
                      const tx = textR * Math.sin(angle);
                      const ty = -textR * Math.cos(angle);
                      const label = index === 0 ? 12 : index;
                      return (
                        <g key={index}>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#F5F0E4"
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            opacity={0.9}
                          />
                          <text
                            x={tx}
                            y={ty + 3}
                            textAnchor="middle"
                            fontSize="6"
                            fill="#F5F0E4"
                            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                    <line
                      x1="0"
                      y1="2"
                      x2="0"
                      y2="-22"
                      stroke="#122033"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      transform={`rotate(${hoursAngle})`}
                    />
                    <line
                      x1="0"
                      y1="2"
                      x2="0"
                      y2="-30"
                      stroke="#111111"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      transform={`rotate(${minutesAngle})`}
                    />
                    <line
                      x1="0"
                      y1="4"
                      x2="0"
                      y2="-34"
                      stroke="#ef4444"
                      strokeWidth="1"
                      strokeLinecap="round"
                      transform={`rotate(${secondsAngle})`}
                    />
                    <circle cx="0" cy="0" r="2.6" fill="#122033" />
                  </g>
                </svg>
              </div>
            )}
          </div>
          <div
            className="absolute inset-0 rounded-full shadow-md"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <img
              src="/clock-back.jpg"
              alt="Back image"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
