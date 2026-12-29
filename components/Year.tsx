"use client";

import { useEffect, useState } from "react";

// Starts with the year the site was built, then switches to the visitor's
// current year after load, so it rolls over on 1 January without a redeploy.
export default function Year({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
