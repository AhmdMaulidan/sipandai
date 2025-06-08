"use client";

import React, { useState } from "react";

export default function Dropdown({
  dateValue,
  children,
  onChange,
}: {
  dateValue: string;
  children: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div>
      <select
        name="year"
        id="year"
        value={dateValue}
        onChange={onChange}
        className="border rounded pl-2 py-1 pr-3"
      >
        {children}
      </select>
    </div>
  );
}
