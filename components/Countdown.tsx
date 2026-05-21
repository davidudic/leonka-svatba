"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownProps = {
  targetDate: string;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
};

const labels = [
  ["days", "dní"],
  ["hours", "hod"],
  ["minutes", "min"],
  ["seconds", "s"]
] as const;

function getTimeLeft(target: number): TimeLeft {
  const difference = target - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isPast: false
  };
}

export function Countdown({ targetDate }: CountdownProps) {
  const target = useMemo(() => new Date(targetDate).getTime(), [targetDate]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(target));

    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [target]);

  return (
    <div className="countdown" aria-label="Odpočet do obřadu">
      <p className="countdownLabel">
        {timeLeft?.isPast ? "Dnes slavíme" : "Do obřadu zbývá"}
      </p>
      <div className="countdownGrid">
        {labels.map(([key, label]) => (
          <span className="countdownUnit" key={key}>
            <strong>{timeLeft ? String(timeLeft[key]).padStart(2, "0") : "--"}</strong>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
