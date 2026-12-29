"use client";

import { useEffect, useState } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  }).format(new Date());

// Renders nothing on the server, then fills in after mount (no hydration mismatch).
export default function LagosTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);

  return <span className="lagos-time">{time && `${time} WAT`}</span>;
}
