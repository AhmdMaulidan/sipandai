"use client";

import React from "react";

export default function Dropdown({
  dateValue,
  children,
  onChange,
  selectId = "year",
}: {
  dateValue: string;
  children: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  selectId?: string;
}) {
  return (
    <div>
      <select
        name={selectId}
        id={selectId}
        value={dateValue}
        onChange={onChange}
        className="border rounded pl-2 py-1 pr-3"
      >
        {children}
      </select>
    </div>
  );
}
