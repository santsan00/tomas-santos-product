"use client";
import { useEffect, useState } from "react";

/** Live local time in Lisbon, e.g. "5:41:32 PM". */
export function Clock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const text = now
    ? now.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit", second: "2-digit" })
    : "\u00a0";
  return <span suppressHydrationWarning className="tabular-nums">{text}</span>;
}
