"use client";

import React, { useState } from "react";

export default function Dropdown({
  dateValue,
  children,
}: {
  dateValue: string;
  children: React.ReactNode;
}) {
  const [value, setValue] = useState(dateValue);

  return (
    <div>
      <select
        name="year"
        id="year"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border rounded pl-2 py-1 pr-3"
      >
        {children}
      </select>
    </div>
  );
}
